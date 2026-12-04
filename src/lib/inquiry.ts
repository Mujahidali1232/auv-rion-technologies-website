/**
 * Project inquiry: shared shape, validation and message formatting.
 * Used by both the contact form (client) and /api/contact (server), so the
 * same rules apply on both sides.
 */
import { budgetRanges, projectTypes } from "@/lib/content";

export type Inquiry = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export const MIN_DETAILS = 30;
const MAX = { name: 120, email: 200, company: 160, details: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(f: Inquiry): InquiryErrors {
  const e: InquiryErrors = {};
  const name = f.name.trim();
  const email = f.email.trim();
  const company = f.company.trim();
  const details = f.details.trim();

  if (name.length < 2) e.name = "Please enter your name.";
  else if (name.length > MAX.name) e.name = "Name is too long.";

  if (!email) e.email = "Please enter your business email.";
  else if (email.length > MAX.email || !EMAIL_RE.test(email)) e.email = "Please enter a valid email address.";

  if (!company) e.company = "Please enter your company or organization.";
  else if (company.length > MAX.company) e.company = "Company name is too long.";

  if (!projectTypes.includes(f.projectType)) e.projectType = "Please choose a project type.";

  if (f.budget && !budgetRanges.includes(f.budget)) e.budget = "Please choose a budget range.";

  if (details.length < MIN_DETAILS)
    e.details = `Please describe your project in at least ${MIN_DETAILS} characters.`;
  else if (details.length > MAX.details) e.details = `Please keep project details under ${MAX.details} characters.`;

  return e;
}

/** Coerce unknown JSON into an Inquiry with string fields only. */
export function toInquiry(data: unknown): Inquiry {
  const d = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  const s = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    name: s(d.name),
    email: s(d.email),
    company: s(d.company),
    projectType: s(d.projectType),
    budget: s(d.budget),
    details: s(d.details),
  };
}

export function inquirySubject(f: Inquiry) {
  return `Project inquiry — ${f.projectType} — ${f.company.trim()}`;
}

export function inquiryText(f: Inquiry) {
  return [
    `Name: ${f.name.trim()}`,
    `Email: ${f.email.trim()}`,
    `Company: ${f.company.trim()}`,
    `Project type: ${f.projectType}`,
    `Budget: ${f.budget || "Not specified"}`,
    "",
    "Project details:",
    f.details.trim(),
  ].join("\n");
}
