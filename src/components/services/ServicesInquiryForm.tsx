"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CircleAlert, CircleCheck } from "lucide-react";
import Link from "next/link";

import { CONTACT_MAILBOXES, LIMITS, validateSubmission, type FieldErrors } from "@/lib/contact/submission";
import type { ContactResponse } from "@/lib/contact/submission";

type Values = {
  name: string;
  company: string;
  email: string;
  message: string;
};

const initialValues: Values = { name: "", company: "", email: "", message: "" };
const inputClass =
  "h-11 w-full rounded-full border border-[#D5DAE1] bg-white px-4 text-[14px] text-its-navy outline-none placeholder:text-its-slate focus:border-its-navy focus:ring-2 focus:ring-its-navy/15 aria-[invalid=true]:border-[#A93B2B]";
const textareaClass =
  "min-h-[92px] w-full resize-y rounded-[16px] border border-[#D5DAE1] bg-white px-4 py-3 text-[14px] text-its-navy outline-none placeholder:text-its-slate focus:border-its-navy focus:ring-2 focus:ring-its-navy/15 aria-[invalid=true]:border-[#A93B2B]";

export default function ServicesInquiryForm({ deliveryReady }: { deliveryReady: boolean }) {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed" | "unavailable">("idle");
  const [trap, setTrap] = useState("");
  const openedAt = useRef<number | null>(null);
  const sentTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") sentTitle.current?.focus();
  }, [status]);

  function update(name: keyof Values, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!deliveryReady || status === "sending") return;

    const result = validateSubmission({
      ...values,
      phone: "",
      inquiryType: "general-business",
    });

    if (!result.ok) {
      setErrors(result.errors);
      const first = ["name", "email", "company", "message"].find(
        (field) => result.errors[field as keyof FieldErrors],
      );
      if (first) requestAnimationFrame(() => document.getElementById(`services-inquiry-${first}`)?.focus());
      return;
    }

    setErrors({});
    setStatus("sending");

    void fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...result.data,
        companyWebsite: trap,
        elapsedMs: Date.now() - (openedAt.current ?? Date.now()),
      }),
    })
      .then(async (response) => ({
        response,
        body: (await response.json().catch(() => null)) as ContactResponse | null,
      }))
      .then(({ response, body }) => {
        if (response.ok && body?.ok) {
          setStatus("sent");
          return;
        }
        if (body && !body.ok && body.code === "invalid" && body.errors) {
          setErrors(body.errors);
          setStatus("idle");
          return;
        }
        if (body && !body.ok && body.code === "not_configured") {
          setStatus("unavailable");
          return;
        }
        setStatus("failed");
      })
      .catch(() => setStatus("failed"));
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[14px] border border-[#DCE7E2] bg-[#F7FAF8] p-5">
        <CircleCheck className="h-6 w-6 text-[#4F6F69]" aria-hidden />
        <h3 ref={sentTitle} tabIndex={-1} className="mt-3 font-semibold text-its-navy outline-none">
          Request received
        </h3>
        <p className="mt-1 text-[13px] leading-[1.5] text-its-slate-ink">
          Your inquiry was sent to <Link className="font-semibold underline" href={`mailto:${CONTACT_MAILBOXES.business}`}>{CONTACT_MAILBOXES.business}</Link>.
        </p>
      </div>
    );
  }

  return (
    <div>
      {!deliveryReady || status === "unavailable" ? (
        <div role="status" className="mb-4 flex gap-2 rounded-[12px] border border-[#EAD9B4] bg-[#FAF1DF] p-3 text-[12.5px] leading-[1.5] text-[#5E4310]">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            This form cannot send right now. Please email{" "}
            <Link className="font-semibold underline" href={`mailto:${CONTACT_MAILBOXES.business}`}>{CONTACT_MAILBOXES.business}</Link>.
          </p>
        </div>
      ) : null}

      <form noValidate onSubmit={onSubmit} className="space-y-2.5">
        <Field
          id="services-inquiry-name"
          label="Full Name"
          error={errors.name}
        >
          <input
            id="services-inquiry-name"
            name="name"
            value={values.name}
            autoComplete="name"
            maxLength={LIMITS.nameMax}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "services-inquiry-name-error" : undefined}
            placeholder="Full Name"
            onChange={(event) => update("name", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field
          id="services-inquiry-company"
          label="Company"
          error={errors.company}
        >
          <input
            id="services-inquiry-company"
            name="company"
            value={values.company}
            autoComplete="organization"
            maxLength={LIMITS.companyMax}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "services-inquiry-company-error" : undefined}
            placeholder="Company"
            onChange={(event) => update("company", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field
          id="services-inquiry-email"
          label="Work Email"
          error={errors.email}
        >
          <input
            id="services-inquiry-email"
            name="email"
            type="email"
            value={values.email}
            autoComplete="email"
            maxLength={LIMITS.emailMax}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "services-inquiry-email-error" : undefined}
            placeholder="Work Email"
            onChange={(event) => update("email", event.target.value)}
            className={inputClass}
          />
        </Field>

        <Field
          id="services-inquiry-message"
          label="Message"
          error={errors.message}
        >
          <textarea
            id="services-inquiry-message"
            name="message"
            value={values.message}
            rows={3}
            maxLength={LIMITS.messageMax}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "services-inquiry-message-error" : undefined}
            placeholder="Message"
            onChange={(event) => update("message", event.target.value)}
            className={textareaClass}
          />
        </Field>

        <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="services-inquiry-website">Leave this field empty</label>
          <input
            id="services-inquiry-website"
            value={trap}
            onChange={(event) => setTrap(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {status === "failed" ? (
          <p role="alert" className="text-[12.5px] leading-[1.5] text-[#A93B2B]">
            Your inquiry was not sent. Please try again or email{" "}
            <Link className="font-semibold underline" href={`mailto:${CONTACT_MAILBOXES.business}`}>{CONTACT_MAILBOXES.business}</Link>.
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "sending" || !deliveryReady}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-its-navy px-5 text-[13px] font-semibold text-white transition hover:bg-[#203A5B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-its-navy disabled:cursor-not-allowed disabled:opacity-55"
        >
          {status === "sending" ? "Sending…" : "Request a Consultation"}
          {status === "sending" ? null : <ArrowRight className="h-4 w-4" aria-hidden />}
        </button>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-[12px] leading-[1.4] text-[#A93B2B]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
