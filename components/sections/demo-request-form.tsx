"use client";

import { useEffect, useState } from "react";

import { AlertIcon, ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import { type DemoInterest, type DemoRequestField, demoRequestSchema } from "@/lib/validation/demo-request";

export interface DemoFormLabels {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  submitLabel: string;
  successMessage: string;
  /** Request type choice; shown only when both option labels are set. */
  defaultInterest?: DemoInterest;
  interestLabel?: string;
  demoOption?: string;
  auditOption?: string;
  auditNote?: string;
  auditSubmitLabel?: string;
}

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<DemoRequestField, string>>;

const FIELDS: { name: DemoRequestField; type: string; autoComplete: string }[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
];

/**
 * Demo form (design-spec §5.12). Validates with the same Zod schema as
 * /api/demo-request, shows per-field errors linked via aria-describedby, and
 * announces the result in a live region. On success the form fades out and a
 * confirmation takes its place in the same space (no layout jump).
 */
export function DemoRequestForm({ labels }: { labels: DemoFormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [interest, setInterest] = useState<DemoInterest>(labels.defaultInterest ?? "demo");
  const choice = labels.demoOption && labels.auditOption;
  const audit = choice && interest === "audit";

  // Links to #audit preselect the free obligation audit; links to #demo switch back.
  // Clicks are watched directly because client-side links update the URL without
  // a hashchange event; the hash check covers arriving with /#audit.
  useEffect(() => {
    const initial = window.setTimeout(() => {
      if (window.location.hash === "#audit") setInterest("audit");
    }, 0);
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      if (href.endsWith("#audit")) setInterest("audit");
      else if (href.endsWith("#demo")) setInterest("demo");
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.clearTimeout(initial);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  const text: Record<DemoRequestField, { label: string; placeholder: string }> = {
    name: { label: labels.nameLabel, placeholder: labels.namePlaceholder },
    email: { label: labels.emailLabel, placeholder: labels.emailPlaceholder },
    company: { label: labels.companyLabel, placeholder: labels.companyPlaceholder },
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Clear the previous attempt's result so it never sits next to new field errors.
    setStatus("idle");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const parsed = demoRequestSchema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({ name: fieldErrors.name?.[0], email: fieldErrors.email?.[0], company: fieldErrors.company?.[0] });
      const firstInvalid = FIELDS.find((field) => fieldErrors[field.name]);
      if (firstInvalid) form.querySelector<HTMLInputElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setStatus("success");
      setMessage(labels.successMessage);
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Something went wrong and your request was not sent. Please try again in a moment.");
    }
  }

  const submitting = status === "submitting";
  const done = status === "success";

  return (
    <div className="demo-stage">
      <form
        noValidate
        onSubmit={onSubmit}
        className={cn("demo-form", done && "is-done")}
        aria-hidden={done ? true : undefined}
        inert={done}
      >
        {choice ? (
          <fieldset className="demo-interest">
            <legend className="demo-label">{labels.interestLabel ?? "I'd like"}</legend>
            <div className="demo-seg">
              {(["demo", "audit"] as const).map((value) => (
                <label key={value} className={cn("demo-seg-opt", interest === value && "is-on")}>
                  <input
                    type="radio"
                    name="interest"
                    value={value}
                    checked={interest === value}
                    onChange={() => setInterest(value)}
                    className="sr-only"
                  />
                  {value === "demo" ? labels.demoOption : labels.auditOption}
                </label>
              ))}
            </div>
            {audit && labels.auditNote ? <p className="t-body-s demo-audit-note">{labels.auditNote}</p> : null}
          </fieldset>
        ) : null}

        {FIELDS.map((field) => {
          const id = `demo-${field.name}`;
          const error = errors[field.name];
          return (
            <div key={field.name} className="demo-field">
              <label htmlFor={id} className="demo-label">
                {text[field.name].label}
              </label>
              <input
                id={id}
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                placeholder={text[field.name].placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                required
                className="demo-input"
              />
              {error ? (
                <p id={`${id}-error`} className="demo-error">
                  <AlertIcon />
                  <span>{error}</span>
                </p>
              ) : null}
            </div>
          );
        })}

        {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="demo-website">Website</label>
          <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-primary btn-lg demo-submit">
          {submitting ? (
            <>
              <span aria-hidden="true" className="demo-spinner" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>{audit ? (labels.auditSubmitLabel ?? labels.submitLabel) : labels.submitLabel}</span>
              <ArrowIcon className="btn-arrow" />
            </>
          )}
        </button>

        <p className="t-caption demo-note text-[var(--text-3)]">We&rsquo;ll only use these details to arrange your&nbsp;{audit ? "audit" : "demo"}.</p>

        <p role="status" aria-live="polite" className="demo-status">
          {status === "error" ? (
            <>
              <AlertIcon />
              <span>{message}</span>
            </>
          ) : null}
        </p>
      </form>

      {done ? (
        <div role="status" className="demo-success">
          <svg className="demo-success-mark" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
            <circle className="demo-success-ring" cx="24" cy="24" r="22" pathLength={1} />
            <path className="demo-success-check" d="m16 24.5 5.5 5.5L32 18.5" pathLength={1} />
          </svg>
          <p className="t-title-m text-[var(--text-1)]">Request received</p>
          <p className="t-body text-[var(--text-2)]">{message}</p>
        </div>
      ) : null}
    </div>
  );
}
