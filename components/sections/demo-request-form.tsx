"use client";

import { useState } from "react";

import { TextLink } from "@/components/ui/button";
import { AlertIcon, ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import {
  CONTRACT_TYPES,
  DEMO_REQUEST_FIELDS,
  type DemoRequestField,
  demoRequestSchema,
  TRACKING_METHODS,
} from "@/lib/validation/demo-request";

import { ChipsField, SelectField, TextAreaField, TextField } from "./demo-form-fields";

export interface DemoFormLabels {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  projectLabel: string;
  projectPlaceholder: string;
  contractTypesLabel: string;
  trackingLabel: string;
  trackingPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  submitLabel: string;
  successMessage: string;
  /** Link under the form for visitors who want a demo (the booking calendar). */
  demoLink?: { label: string; url: string };
}

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<DemoRequestField, string>>;

/** Reads the form into the request shape: chips arrive as a list, empty choices as undefined. */
function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  const text = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value : undefined;
  };
  return {
    name: text("name") ?? "",
    email: text("email") ?? "",
    company: text("company") ?? "",
    projectName: text("projectName") ?? "",
    contractTypes: data.getAll("contractTypes").filter((value): value is string => typeof value === "string"),
    trackingMethod: text("trackingMethod") || undefined,
    notes: text("notes") || undefined,
    website: text("website") || undefined,
  };
}

/**
 * Free obligation audit form (design-spec §5.12), the same questions as the old
 * contractpower.ai /free-audit form. Validates with the same Zod schema as
 * /api/demo-request, shows per-field errors linked via aria-describedby, and
 * announces the result in a live region. On success the form fades out and a
 * confirmation takes its place in the same space (no layout jump).
 */
export function DemoRequestForm({ labels }: { labels: DemoFormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Clear the previous attempt's result so it never sits next to new field errors.
    setStatus("idle");
    setMessage("");
    const form = event.currentTarget;

    const parsed = demoRequestSchema.safeParse(readForm(form));
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors(Object.fromEntries(DEMO_REQUEST_FIELDS.map((field) => [field, fieldErrors[field]?.[0]])));
      const firstInvalid = DEMO_REQUEST_FIELDS.find((field) => fieldErrors[field]);
      if (firstInvalid) form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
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
      setMessage("Something went wrong. Please try again or email bryan@contractpower.ai.");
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
        <div className="demo-fields">
          <div className="demo-row">
            <TextField name="name" label={labels.nameLabel} placeholder={labels.namePlaceholder} autoComplete="name" maxLength={100} error={errors.name} />
            <TextField name="email" type="email" label={labels.emailLabel} placeholder={labels.emailPlaceholder} autoComplete="email" error={errors.email} />
          </div>
          <div className="demo-row">
            <TextField name="company" label={labels.companyLabel} placeholder={labels.companyPlaceholder} autoComplete="organization" maxLength={150} error={errors.company} />
            <TextField name="projectName" label={labels.projectLabel} placeholder={labels.projectPlaceholder} autoComplete="off" maxLength={150} error={errors.projectName} />
          </div>
          <ChipsField name="contractTypes" label={labels.contractTypesLabel} options={CONTRACT_TYPES} error={errors.contractTypes} />
          <SelectField
            name="trackingMethod"
            label={labels.trackingLabel}
            placeholder={labels.trackingPlaceholder}
            options={TRACKING_METHODS}
            error={errors.trackingMethod}
          />
          <TextAreaField name="notes" label={labels.notesLabel} placeholder={labels.notesPlaceholder} error={errors.notes} />
        </div>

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
              <span>{labels.submitLabel}</span>
              <ArrowIcon className="btn-arrow" />
            </>
          )}
        </button>

        <p className="t-caption demo-note text-[var(--text-3)]">We&rsquo;ll only use these details to arrange your&nbsp;audit.</p>
        {labels.demoLink ? (
          <p className="t-body-s demo-alt">
            <TextLink href={labels.demoLink.url}>{labels.demoLink.label}</TextLink>
          </p>
        ) : null}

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
