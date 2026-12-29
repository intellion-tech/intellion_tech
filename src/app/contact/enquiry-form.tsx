"use client";

import Link from "@/components/ui/site-link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleCheck, LoaderCircle } from "lucide-react";
import { Suspense, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { institutionTypes } from "@/config/site";
import { submitEnquiry } from "./actions";
import { programs, steps, validateEnquiry, type Errors, type Field } from "./enquiry";
import styles from "./contact.module.css";

export function EnquiryForm() {
  return <Suspense fallback={<Form />}><EnquiryForRequest /></Suspense>;
}

function EnquiryForRequest() {
  const demo = useSearchParams().get("request") === "school-demonstration";
  return <Form key={demo ? "school" : "general"} demo={demo} />;
}

function Form({ demo = false }: { demo?: boolean }) {
  const [step, setStep] = useState(0);
  const [institution, setInstitution] = useState("School");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState<"synthetic" | "local" | null>(null);
  const lock = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<{ id: string }>();
  const school = institution === "School";
  const last = step === steps.length - 1;

  useEffect(() => {
    if (focus && !pending) panel.current?.querySelector<HTMLElement>("#" + focus.id)?.focus();
  }, [focus, pending]);

  function go(index: number) {
    setStep(index);
    setError("");
    setErrors({});
    setFocus({ id: "formTitle" });
  }

  function showErrors(next: Errors) {
    const index = steps.findIndex(s => s.fields.some(key => next[key]));
    if (index < 0) return false;
    setStep(index);
    setErrors(next);
    setFocus({ id: steps[index].fields.find(key => next[key])! });
    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current) return;
    const data = new FormData(event.currentTarget);
    const { errors: invalid } = validateEnquiry(data);
    setError("");
    if (!last) {
      const current: Errors = {};
      for (const field of steps[step].fields) if (invalid[field]) current[field] = invalid[field];
      if (!showErrors(current)) go(step + 1);
      return;
    }
    if (showErrors(invalid)) return;
    setErrors({});
    lock.current = true;
    setPending(true);
    try {
      const result = await submitEnquiry(data);
      if (result.errors) showErrors(result.errors);
      else if (result.error) {
        setError(result.error);
        setFocus({ id: "saveError" });
      }
      else if (result.stored) {
        setSaved(result.synthetic ? "synthetic" : "local");
        setFocus({ id: "receipt" });
      }
    } catch {
      setError("We couldn’t confirm that your request was saved. Check your connection and try again.");
      setFocus({ id: "saveError" });
    } finally {
      lock.current = false;
      setPending(false);
    }
  }

  const attrs = (id: Field) => ({
    id, name: id, required: id !== "message" && id !== "meetingDate",
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? id + "-error" : undefined,
  });
  function issue(id: Field) {
    return errors[id] && <span className={styles.issue} id={id + "-error"}>{errors[id]}</span>;
  }
  function field(id: Field, label: string, input: ReactNode, wide = false) {
    return (
      <div className={wide ? styles.wide : undefined}>
        <label htmlFor={id}>{label}</label>
        {input}
        {issue(id)}
      </div>
    );
  }

  return (
    <div className={styles.panel} data-theme="light" ref={panel}>
      {saved ? (
        <div className={styles.receipt} role="status">
          <CircleCheck size={52} aria-hidden="true" />
          <h2 id="receipt" tabIndex={-1}>{saved === "synthetic" ? "Test enquiry saved" : "Enquiry received"}</h2>
          <p>{saved === "synthetic" ? "This test record is stored separately. No messages were sent." :
            "Thank you. Your demonstration request has been recorded. A meeting date still needs to be agreed."}</p>
          <Link href="/programs" className="horizon-button">Explore programs <ArrowRight /></Link>
        </div>
      ) : (
        <form method="post" onSubmit={handleSubmit} noValidate aria-labelledby="formTitle" aria-busy={pending}
          onInput={e => {
            const field = (e.target as HTMLInputElement).name as Field;
            if (errors[field]) setErrors(old => ({ ...old, [field]: undefined }));
            setError("");
          }}>
          <div className={styles.top}>
            <h2 id="formTitle" tabIndex={-1}>{school ? "School" : "Institutional"} enquiry</h2>
            <span aria-live="polite">Step 0{step + 1} / 03</span>
          </div>
          <ol className={styles.steps} aria-label="Enquiry progress">
            {steps.map((s,i) => (
              <li key={s.label} aria-current={i === step ? "step" : undefined} data-done={i < step}>
                <span>{i < step ? <Check size={16} aria-label="Complete" /> : i + 1}</span>
                {i === 0 && !school ? "Institution" : s.label}
              </li>
            ))}
          </ol>
          <div className={styles.trap} aria-hidden="true">
            <label htmlFor="website">Leave blank</label>
            <input type="text" name="website" id="website" autoComplete="off" tabIndex={-1} />
          </div>
          <fieldset hidden={step !== 0} disabled={pending}>
            <legend className="sr-only">Institution details</legend>
            {field("institutionName", school ? "School name" : "Institution name",
              <input {...attrs("institutionName")} autoComplete="organization" placeholder="Full name of your institution" maxLength={150} />, true)}
            {field("institutionType", "Institution type",
              <select {...attrs("institutionType")} value={institution} onChange={e => setInstitution(e.target.value)}>
                {institutionTypes.map(type => <option key={type}>{type}</option>)}
              </select>)}
            {field("studentCount", "Approx. number of students",
              <input {...attrs("studentCount")} inputMode="numeric" maxLength={8} placeholder="e.g. 500" />)}
            {field("city", "City", <input {...attrs("city")} autoComplete="address-level2" maxLength={150} placeholder="City or town" />, true)}
            {field("institutionLocation", school ? "School location" : "Institution location",
              <input {...attrs("institutionLocation")} maxLength={150} autoComplete="street-address" placeholder="Campus address or area" />, true)}
          </fieldset>
          <fieldset hidden={step !== 1} disabled={pending}>
            <legend className="sr-only">Your contact details</legend>
            {field("name","Contact person’s full name", <input {...attrs("name")} autoComplete="name" maxLength={150} placeholder="Full name" />, true)}
            {field("designation","Designation", <input {...attrs("designation")} autoComplete="organization-title" maxLength={150} placeholder="e.g. Principal" />, true)}
            {field("email","Official email address", <input {...attrs("email")} type="email" maxLength={254} autoComplete="email" placeholder="name@school.edu" />, true)}
            {field("phone","Phone number", <input {...attrs("phone")} type="tel" autoComplete="tel" maxLength={32} placeholder="Include your country code" />, true)}
          </fieldset>
          <fieldset hidden={step !== 2} disabled={pending}>
            <legend className="sr-only">Demonstration preferences</legend>
            {field("program", "Program interest",
              <select {...attrs("program")} defaultValue={demo ? programs[2] : ""}>
                <option disabled value="">Choose a program</option>
                {programs.map(program => <option key={program}>{program}</option>)}
              </select>, true)}
            {field("meetingDate", "Preferred meeting date (optional)", <>
              <input {...attrs("meetingDate")} type="date" aria-describedby={errors.meetingDate ? "dateNote meetingDate-error" : "dateNote"} />
              <small id="dateNote">A preferred date does not reserve a meeting.</small>
            </>, true)}
            {field("message","Additional requirements (optional)", <>
              <textarea {...attrs("message")} rows={3} maxLength={2000} placeholder="Learning goals, facilities or scheduling needs"
                aria-describedby={errors.message ? "noStudentInfo message-error" : "noStudentInfo"}
                defaultValue={demo ? "I’d like to request a school demonstration of AI and robotics training." : ""} />
              <small id="noStudentInfo">Please leave out individual student information.</small>
            </>, true)}
            <div className={styles.wide}>
              <label className={styles.consent}>
                <input {...attrs("consent")} type="checkbox" value="yes" />
                I agree that Intellion Tech may contact me about this enquiry.
              </label>
              {issue("consent")}
            </div>
          </fieldset>
          {Object.values(errors).some(Boolean) && <p className="sr-only" role="alert">Check the highlighted fields before continuing.</p>}
          {error && <p id="saveError" tabIndex={-1} role="alert" className={styles.issue}>{error}</p>}
          <div className={styles.actions}>
            {step > 0 && <button type="button" onClick={() => go(step-1)} disabled={pending}><ArrowLeft /> Back</button>}
            <button type="submit" className="horizon-button" disabled={pending}>
              {pending ? <>Saving… <LoaderCircle className={styles.spin} /></> :
                last ? <>Request {school ? "a School" : "an Institutional"} Demonstration <ArrowUpRight /></> : <>Continue <ArrowRight /></>}
            </button>
          </div>
          <div className={styles.note}>
            <span role="status">{pending ? "Saving your enquiry…" : "All fields are required unless marked optional."}</span>
            <Link href="/privacy" target="_blank" rel="noopener">Privacy policy<span className="sr-only"> (opens in new tab)</span></Link>
          </div>
        </form>
      )}
    </div>
  );
}
