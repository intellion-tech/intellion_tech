import { institutionTypes } from "../../config/site";

export const programs = [
  "Artificial Intelligence",
  "Robotics",
  "Both AI and Robotics",
  "General consultation",
] as const;

export const steps = [
  { label: "School", fields: ["institutionName", "institutionType", "studentCount", "city", "institutionLocation"] },
  { label: "Contact", fields: ["name", "designation", "email", "phone"] },
  { label: "Meeting", fields: ["program", "meetingDate", "message", "consent"] },
] as const;

export type Field = typeof steps[number]["fields"][number];
export type Errors = Partial<Record<Field, string>>;

export function validateEnquiry(form: FormData) {
  const errors: Errors = {};
  const read = (key: Field) => {
    const entries = form.getAll(key);
    if (entries.length > 1 || (entries.length === 1 && typeof entries[0] !== "string")) {
      errors[key] = "Enter one value for this field.";
      return "";
    }
    const raw = String(entries[0] ?? "");
    // Reject control characters before JSONB storage. Textareas can contain newlines.
    const plain = key === "message" ? raw.replace(/[\t\r\n]/g, "") : raw;
    if (/\p{Cc}/u.test(plain)) {
      errors[key] = "Remove unsupported control characters.";
      return "";
    }
    return raw.trim().normalize("NFC");
  };
  function text(key: Field, label: string) {
    const value = read(key).replace(/\s+/g, " ");
    if (!value || !/[\p{L}\p{N}]/u.test(value) || value.length > 150)
      errors[key] = `Enter ${label} using up to 150 characters.`;
    return value;
  }
  const institutionName = text("institutionName", "the school or institution name");
  const institutionType = read("institutionType");
  if (!institutionTypes.some(t => t === institutionType)) errors.institutionType = "Select an institution type.";
  const count = read("studentCount");
  if (!/^[1-9]\d{0,7}$/.test(count)) errors.studentCount = "Enter a whole number from 1 to 99,999,999.";
  const city = text("city", "your city");
  const institutionLocation = text("institutionLocation", "the campus location");
  const name = text("name", "your full name");
  const designation = text("designation", "your job title");
  const email = read("email").toLowerCase();
  const [local, domain, extra] = email.split("@");
  if (email.length > 254 || !local || local.length > 64 || extra !== undefined ||
    /[\s<>(),;:"\\[\]]|^\.|\.\.|\.$/.test(local) || !domain?.includes(".") ||
    domain.split(".").some(label => !/^[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?$/u.test(label)))
    errors.email = "Enter a valid official email address.";
  const rawPhone = read("phone");
  const phone = rawPhone.replace(/[ ()-]/g, "");
  if (!/^\+?\d{7,15}$/.test(phone) || rawPhone.length > 32 ||
    /^\+0|^\+?0+$/.test(phone) || /[()]/.test(rawPhone.replace(/\(\d+\)/g, "")))
    errors.phone = "Enter 7 to 15 digits, with an optional country code.";
  const program = read("program");
  if (!programs.some(p => p === program)) errors.program = "Select a program or general consultation.";
  const meetingDate = read("meetingDate");
  if (meetingDate && (!/^\d{4}-\d{2}-\d{2}$/.test(meetingDate) ||
    !Number.isFinite(Date.parse(meetingDate)) ||
    new Date(meetingDate).toISOString().slice(0,10) !== meetingDate ||
    meetingDate < new Date().toISOString().slice(0,10))) {
    errors.meetingDate = "Choose today or a future date, or leave the date blank.";
  }
  const message = read("message").replace(/\r\n?/g, "\n");
  if (message.length > 2000) errors.message = "Use 2,000 characters or fewer.";
  const consent = read("consent") === "yes";
  if (!consent) errors.consent = "Please confirm that we may contact you about this enquiry.";

  return { errors, enquiry: {
    institutionName, institutionType, studentCount: Number(count), city, institutionLocation,
    name, designation, email, phone, program, meetingDate, message, consent,
  } };
}

export type Enquiry = ReturnType<typeof validateEnquiry>["enquiry"];
