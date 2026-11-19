"use client";

import { useState } from "react";

import { ArrowIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import { type DemoRequestField, demoRequestSchema } from "@/lib/validation/demo-request";

export interface DemoFormLabels {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  submitLabel: string;
  successMessage: string;
}

type Status = "idle" | "submitting" | "success" | "error";
type FieldErrors = Partial<Record<DemoRequestField, string>>;

const FIELDS: { name: DemoRequestField; type: string; autoComplete: string }[] = [
  { name: "name", type: "text", autoComplete: "name" },
  { name: "email", type: "email", autoComplete: "email" },
  { name: "company", type: "text", autoComplete: "organization" },
];

/**
 * Demo form (Figma CP02 / Form Field 38:170 + Pill Button). Validates with
 * the same Zod schema as /api/demo-request, shows per-field errors linked
 * via aria-describedby, and announces the result in a live region.
 */
export function DemoRequestForm({ labels }: { labels: DemoFormLabels }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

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

  return (
    <form noValidate onSubmit={onSubmit} className="flex w-full flex-col gap-[var(--space-6)]">
      {FIELDS.map((field) => {
        const id = `demo-${field.name}`;
        const error = errors[field.name];
        return (
          <div key={field.name} className="flex flex-col gap-[var(--space-2)]">
            <label htmlFor={id} className="text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)]">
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
              className={cn(
                "w-full border bg-[var(--color-background)] p-[var(--space-4)] text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)] text-[var(--color-foreground)] placeholder:text-[var(--color-foreground-muted)] focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-[var(--color-accent)]",
                error ? "border-[var(--color-danger)]" : "border-[var(--color-border)]",
              )}
            />
            {error ? (
              <p id={`${id}-error`} className="text-[13px] leading-[20px] text-[var(--color-danger)]">
                {error}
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

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex cursor-pointer items-center gap-[var(--space-4)] self-start rounded-[var(--radius-pill)] bg-[var(--color-accent)] py-[var(--space-2)] pl-[24px] pr-[var(--space-2)] text-[14px] uppercase leading-none text-[var(--color-accent-foreground)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
      >
        <span>{status === "submitting" ? "Sending…" : labels.submitLabel}</span>
        <span className="flex size-[36px] items-center justify-center rounded-[var(--radius-pill)] transition-transform group-hover:translate-x-[2px]">
          <ArrowIcon />
        </span>
      </button>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "text-[length:var(--text-body-sm)] leading-[var(--leading-body-sm)]",
          status === "error" ? "text-[var(--color-danger)]" : "text-[var(--color-accent)]",
        )}
      >
        {message}
      </p>
    </form>
  );
}
