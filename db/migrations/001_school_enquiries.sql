CREATE TABLE IF NOT EXISTS public.intellion_school_enquiries (
  received_at timestamptz NOT NULL,
  received_day date NOT NULL,
  fingerprint text NOT NULL,
  details jsonb NOT NULL,
  PRIMARY KEY (received_day, fingerprint),
  CHECK (received_day = (received_at AT TIME ZONE 'UTC')::date)
);

ALTER TABLE public.intellion_school_enquiries ENABLE ROW LEVEL SECURITY;
