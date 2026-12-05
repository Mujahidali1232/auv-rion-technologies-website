"use client";

import { type FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Loader2, Mail } from "lucide-react";
import { budgetRanges, company, projectTypes, services } from "@/lib/content";
import {
  type Inquiry,
  type InquiryErrors,
  MIN_DETAILS,
  inquirySubject,
  inquiryText,
  validateInquiry,
} from "@/lib/inquiry";

type Status = "idle" | "sending" | "sent" | "fallback";

/** FormSubmit form ID (the alias FormSubmit issues after activation; hides the inbox address). */
const FORMSUBMIT_ID = "3f8059b6ebc0e1744aaf8be260491444";

function initialType(param: string | null) {
  if (!param) return "";
  const match = services.find((s) => s.slug === param);
  return match ? match.title : "";
}

const panel =
  "rounded-xl border border-line bg-white p-7 shadow-[0_30px_60px_-40px_rgba(7,20,34,0.35)] sm:p-10";
const secondaryBtn =
  "inline-flex h-10 items-center gap-2 rounded-md border border-line-strong bg-white px-4 text-sm font-semibold text-navy hover:border-navy/40";

export function ContactForm() {
  const params = useSearchParams();
  const [fields, setFields] = useState<Inquiry>(() => ({
    name: "",
    email: "",
    company: "",
    projectType: initialType(params.get("service")),
    budget: "",
    details: "",
  }));
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);

  const subject = inquirySubject(fields);
  const body = inquiryText(fields);
  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  function update<K extends keyof Inquiry>(key: K, value: Inquiry[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function focusFirst(found: InquiryErrors) {
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`field-${first}`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setFormError("");

    const found = validateInquiry(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirst(found);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        errors?: InquiryErrors;
      };

      if (res.ok) {
        setStatus("sent");
        return;
      }
      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        focusFirst(data.errors);
        return;
      }
      if (res.status === 429) {
        setFormError(data.error ?? "Too many inquiries. Please try again later.");
        setStatus("idle");
        return;
      }
      // Server email is not configured or failed: deliver through FormSubmit,
      // and only if that fails too, let the visitor use their own email app.
      setStatus((await sendViaFormSubmit()) ? "sent" : "fallback");
    } catch {
      setStatus((await sendViaFormSubmit()) ? "sent" : "fallback");
    }
  }

  /** Key-free delivery via FormSubmit (https://formsubmit.co), from the browser. */
  async function sendViaFormSubmit() {
    if (honeypot.trim()) return true;
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: subject,
          _replyto: fields.email.trim(),
          _template: "table",
          _captcha: "false",
          Name: fields.name.trim(),
          Email: fields.email.trim(),
          Company: fields.company.trim(),
          "Project type": fields.projectType,
          Budget: fields.budget || "Not specified",
          "Project details": fields.details.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      return res.ok && String(data.success) === "true";
    } catch {
      return false;
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(`To: ${company.email}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (status === "sent") {
    return (
      <div className={panel} role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={24} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy">
          Thank you — your inquiry has been sent.
        </h3>
        <p className="mt-3 leading-relaxed text-body">
          We have received your project details and will reply to{" "}
          <span className="font-semibold text-navy">{fields.email.trim()}</span>. If you need to
          add anything in the meantime, email{" "}
          <a href={`mailto:${company.email}`} className="font-semibold text-brand-deep hover:underline">
            {company.email}
          </a>
          .
        </p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className={panel} role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-deep">
          <Mail size={22} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-navy">
          Please send your inquiry by email.
        </h3>
        <p className="mt-3 leading-relaxed text-body">
          We couldn&apos;t deliver the form automatically just now, so nothing has been sent yet.
          Open it in your email app — it&apos;s already addressed to{" "}
          <span className="font-semibold text-navy">{company.email}</span> and filled in — then
          press <strong className="text-navy">Send</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={mailto}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-deep"
          >
            <Mail size={16} /> Open in email app
          </a>
          <button type="button" onClick={copyMessage} className={secondaryBtn}>
            {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy message"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand-deep hover:text-brand"
        >
          ← Edit your inquiry
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const label = "block text-sm font-semibold text-navy";
  const errorCn = "mt-1.5 text-xs font-medium text-[#c23a3a]";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Project inquiry"
      className="relative rounded-xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(7,20,34,0.35)] sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name" className={label}>
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            className="field mt-2"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name ? <p id="error-name" className={errorCn}>{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="field-email" className={label}>
            Business Email <span className="text-brand">*</span>
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            className="field mt-2"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {errors.email ? <p id="error-email" className={errorCn}>{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="field-company" className={label}>
            Company <span className="text-brand">*</span>
          </label>
          <input
            id="field-company"
            name="company"
            type="text"
            autoComplete="organization"
            className="field mt-2"
            value={fields.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "error-company" : undefined}
          />
          {errors.company ? <p id="error-company" className={errorCn}>{errors.company}</p> : null}
        </div>

        <div>
          <label htmlFor="field-projectType" className={label}>
            Project Type <span className="text-brand">*</span>
          </label>
          <select
            id="field-projectType"
            name="projectType"
            className="field mt-2"
            value={fields.projectType}
            onChange={(e) => update("projectType", e.target.value)}
            aria-invalid={!!errors.projectType}
            aria-describedby={errors.projectType ? "error-projectType" : undefined}
          >
            <option value="">Select a project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.projectType ? <p id="error-projectType" className={errorCn}>{errors.projectType}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-budget" className={label}>
            Project Budget <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id="field-budget"
            name="budget"
            className="field mt-2"
            value={fields.budget}
            onChange={(e) => update("budget", e.target.value)}
          >
            <option value="">Select a range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-details" className={label}>
            Project Details <span className="text-brand">*</span>
          </label>
          <textarea
            id="field-details"
            name="details"
            rows={6}
            placeholder="What would you like to build or improve? Include goals, key features and any timeline."
            className="field mt-2 resize-y"
            value={fields.details}
            onChange={(e) => update("details", e.target.value)}
            aria-invalid={!!errors.details}
            aria-describedby={errors.details ? "error-details" : "hint-details"}
          />
          {errors.details ? (
            <p id="error-details" className={errorCn}>{errors.details}</p>
          ) : (
            <p id="hint-details" className="mt-1.5 text-xs text-muted">
              {fields.details.trim().length}/{MIN_DETAILS} characters minimum
            </p>
          )}
        </div>
      </div>

      {/* Honeypot for spam bots — hidden from people and assistive technology. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="field-website">Website</label>
        <input
          id="field-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {formError ? (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-md border border-[#f0c4c4] bg-[#fdf3f3] px-4 py-3 text-sm text-[#a12f2f]">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {formError}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          Your details are sent securely to {company.email} and used only to respond to your
          inquiry.
        </p>
        <button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className="btn-sheen group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md bg-brand px-6 text-[0.9375rem] font-semibold text-white shadow-[0_8px_20px_-12px_rgba(30,134,229,0.8)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_14px_30px_-12px_rgba(30,134,229,0.75)] active:translate-y-0 active:scale-[0.98] disabled:cursor-wait disabled:opacity-75 motion-reduce:transform-none"
        >
          {sending ? (
            <>
              Sending… <Loader2 size={17} className="animate-spin" />
            </>
          ) : (
            <>
              Send Inquiry
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
