-- Run as the owner of the existing inbox. No other business table is needed.
BEGIN;

CREATE INDEX IF NOT EXISTS intellion_enquiries_received_at
  ON public.intellion_school_enquiries (received_at);

-- AFTER INSERT skips conflicts handled by DO NOTHING. A short transaction lock
-- serializes the count across workers. Under READ COMMITTED the next statement
-- sees the previous worker's commit, as well as this transaction's new row.
CREATE OR REPLACE FUNCTION public.check_intellion_enquiry_rate()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, pg_temp
AS $$
DECLARE
  recent integer;
  by_mail integer;
  by_phone integer;
BEGIN
  PERFORM pg_advisory_xact_lock(187421, 1);
  SELECT count(*) FILTER (WHERE received_at >= statement_timestamp() - interval '1 minute'),
         count(*) FILTER (WHERE details->>'email' = NEW.details->>'email'),
         count(*) FILTER (WHERE ltrim(details->>'phone', '+') = ltrim(NEW.details->>'phone', '+'))
    INTO recent, by_mail, by_phone
    FROM public.intellion_school_enquiries
    WHERE received_at >= statement_timestamp() - interval '15 minutes';

  IF recent > 120 THEN
    RAISE EXCEPTION 'Enquiry capacity reached' USING ERRCODE = 'P1801';
  END IF;
  IF by_mail > 5 OR by_phone > 5 THEN
    RAISE EXCEPTION 'Contact limit reached' USING ERRCODE = 'P1802';
  END IF;
  RETURN NULL;
END;
$$;

REVOKE ALL ON FUNCTION public.check_intellion_enquiry_rate() FROM PUBLIC;
REVOKE ALL ON TABLE public.intellion_school_enquiries FROM PUBLIC;

CREATE OR REPLACE TRIGGER intellion_enquiry_rate
  AFTER INSERT ON public.intellion_school_enquiries
  FOR EACH ROW EXECUTE FUNCTION public.check_intellion_enquiry_rate();

COMMIT;
