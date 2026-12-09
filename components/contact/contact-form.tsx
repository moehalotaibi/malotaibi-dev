"use client";

// Contact form — posts straight from the browser to Web3Forms so messages
// land in Moe's inbox (no mail app). Client-direct is deliberate: their API
// sits behind Cloudflare bot checks that reject server-side relays, and the
// access key is public-by-design (domain-locked on their side). The server
// page passes the key in from env. Drawn like a mail compose window on the
// contact sheet's grid: a "To" line, then one hairline-divided row per
// field with its grey label on the left and no box around the input, the
// message, and a footer with the note and the send button. The row being
// typed in tints and gets a bar on its left edge. Name / email / phone /
// message, inline validation, and idle → sending → success/error states.
// On failure a mailto link keeps a way out. The
// hidden "botcheck" input is a bot honeypot (never name it anything a
// browser might autofill — "company" once swallowed a real message): filled in → fake success,
// nothing sent.

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { BUTTON_OUTLINE, BUTTON_SOLID } from "@/components/about/profile-parts";
import { StatusBadge } from "@/components/about/row-parts";
import { UI } from "@/components/icons";
import { contact, site } from "@/lib/content";
import { SHEET, SHEET_LABEL, SHEET_ROW } from "./contact-sheet";

// No box of its own: the row is the field. 16px type on phones, because
// iOS zooms the page into any smaller field.
const FIELD_CLASS =
  "block w-full bg-transparent py-3 text-base leading-6 text-cream outline-none placeholder:text-paper-dim sm:text-[0.9375rem]";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FieldName = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "success" | "error";

function validate(values: Record<FieldName, string>): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 1 || name.length > 100)
    errors.name = contact.form.errors.name;
  if (!EMAIL_RE.test(email)) errors.email = contact.form.errors.email;
  if (phone.length > 30) errors.phone = contact.form.errors.phone;
  if (message.length < 1 || message.length > 5000)
    errors.message = contact.form.errors.message;

  return errors;
}

/** One row of the window: the label, the field, and its error under it. */
function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${SHEET_ROW} items-start transition-colors focus-within:bg-tint/[0.035] ${
        error
          ? "shadow-[inset_2px_0_0_rgb(var(--c-pink))]"
          : "focus-within:shadow-[inset_2px_0_0_rgb(var(--c-cream))]"
      }`}
    >
      <label htmlFor={id} className={`${SHEET_LABEL} py-3`}>
        {label}
      </label>
      <div className="min-w-0 flex-1">
        {children}
        {error ? (
          <p
            id={`${id}-error`}
            className="-mt-1.5 pb-2.5 text-[0.8125rem] leading-5 text-accent-pink"
          >
            {error}
          </p>
        ) : null}
      </div>
      {hint ? (
        <span className="shrink-0 py-3 text-xs leading-6 text-paper-mid">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  // The form leaves the page once the message is sent: hand the keyboard
  // focus to the confirmation so it is not dropped.
  useEffect(() => {
    if (status === "success") sentRef.current?.focus();
  }, [status]);

  const setValue = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear a field's error as soon as it's edited again.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const ariaProps = (field: FieldName) =>
    errors[field]
      ? ({
          "aria-invalid": true,
          "aria-describedby": `contact-${field}-error`,
        } as const)
      : ({ "aria-invalid": false } as const);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = (
      ["name", "email", "phone", "message"] as FieldName[]
    ).find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)
        ?.focus();
      return;
    }

    const company =
      formRef.current?.querySelector<HTMLInputElement>("#contact-botcheck")
        ?.value ?? "";
    if (company !== "") {
      // Bot filled the honeypot: pretend it worked, send nothing.
      setStatus("success");
      return;
    }
    if (!accessKey) {
      // Env not configured — the error state carries the mailto way out.
      setStatus("error");
      return;
    }

    setStatus("sending");
    const name = values.name.trim();
    const phone = values.phone.trim();
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio contact from ${name}`,
          from_name: name,
          email: values.email.trim(),
          ...(phone ? { phone } : {}),
          message: values.message.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      setStatus(response.ok && data?.success ? "success" : "error");
    } catch {
      // Network failure — same fallback as a rejected submit.
      setStatus("error");
    }
  };

  const reset = () => {
    setValues({ name: "", email: "", phone: "", message: "" });
    setErrors({});
    setStatus("idle");
  };

  // ---------------------------------------------------------- success
  if (status === "success") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-3 rounded-xl border border-rule bg-raised px-4 py-4 outline-none"
      >
        {/* The same green chip as the current job on the About page. */}
        <StatusBadge>{contact.form.success.chip}</StatusBadge>
        <p className="text-sm leading-5 text-paper-mid">
          {contact.form.success.body}
        </p>
        <button type="button" onClick={reset} className={BUTTON_OUTLINE}>
          {contact.form.success.again}
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  // ------------------------------------------------------------- form
  return (
    <form ref={formRef} onSubmit={onSubmit} className={`relative ${SHEET}`} noValidate>
      <div className="divide-y divide-rule">
        {/* Who it goes to. Not a field: it only ever goes to Moe. */}
        <div className={`${SHEET_ROW} min-h-12 items-center`}>
          <span className={SHEET_LABEL}>{contact.form.toLabel}</span>
          <span className="flex min-w-0 items-center gap-2 text-[0.9375rem] font-medium leading-6 text-cream">
            <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full border border-rule bg-ink">
              <Image
                src="/work/mohammed-avatar.jpg"
                alt=""
                fill
                sizes="24px"
                className="object-cover object-top"
              />
            </span>
            <span className="truncate">{site.fullName}</span>
          </span>
        </div>

        <Field
          id="contact-name"
          label={contact.form.nameLabel}
          error={errors.name}
        >
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValue("name", e.target.value)}
            placeholder={contact.form.namePlaceholder}
            className={FIELD_CLASS}
            {...ariaProps("name")}
          />
        </Field>

        <Field
          id="contact-email"
          label={contact.form.emailLabel}
          error={errors.email}
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValue("email", e.target.value)}
            placeholder={contact.form.emailPlaceholder}
            className={FIELD_CLASS}
            {...ariaProps("email")}
          />
        </Field>

        <Field
          id="contact-phone"
          label={contact.form.phoneLabel}
          hint={contact.form.phoneHint}
          error={errors.phone}
        >
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValue("phone", e.target.value)}
            placeholder={contact.form.phonePlaceholder}
            className={FIELD_CLASS}
            {...ariaProps("phone")}
          />
        </Field>

        <Field
          id="contact-message"
          label={contact.form.messageLabel}
          error={errors.message}
        >
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(e) => setValue("message", e.target.value)}
            placeholder={contact.form.messagePlaceholder}
            className={`${FIELD_CLASS} min-h-[9rem] resize-y`}
            {...ariaProps("message")}
          />
        </Field>
      </div>

      {/* Honeypot — invisible to people (and their screen readers), tempting
          to bots. Filled in → the API pretends success and sends nothing. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-botcheck">Leave this field empty</label>
        <input
          id="contact-botcheck"
          name="botcheck"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-rule bg-ink/50 px-3.5 py-2.5 sm:px-4">
        {status === "error" ? (
          <p className="text-sm leading-5 text-accent-pink" role="alert">
            {contact.form.error.line}{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-cream underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-paper"
            >
              {contact.form.error.mailto}
            </a>
          </p>
        ) : (
          <p className="text-[0.8125rem] leading-5 text-paper-mid">
            {contact.form.note}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className={`${BUTTON_SOLID} ms-auto disabled:opacity-40`}
        >
          {/* Both labels share one cell, so the button keeps its width
              when the label turns to "Sending". */}
          <span className="grid">
            <span
              className={`col-start-1 row-start-1 ${sending ? "invisible" : ""}`}
            >
              {contact.form.submit}
            </span>
            <span
              className={`col-start-1 row-start-1 ${sending ? "" : "invisible"}`}
            >
              {contact.form.sending}
            </span>
          </span>
          <UI name="arrow-right" className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );
}
