"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";

interface ContactFormProps {
  email: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName(value: string): string | undefined {
  return value.trim().length === 0 ? "Tell me your name." : undefined;
}

function validateEmail(value: string): string | undefined {
  return !EMAIL_PATTERN.test(value.trim())
    ? "I need a valid email to reply."
    : undefined;
}

function validateMessage(value: string): string | undefined {
  return value.trim().length < 10
    ? "Write a little more (10+ characters)."
    : undefined;
}

const INPUT_BASE_CLASSES =
  "w-full rounded-xl border bg-neutral-100/70 px-3.5 py-2.5 text-[14px] text-neutral-950 placeholder:text-neutral-400 transition-colors focus:bg-white focus:outline-none dark:bg-white/[0.04] dark:text-neutral-50 dark:placeholder:text-neutral-500 dark:focus:bg-white/[0.06]";

const INPUT_DEFAULT_BORDER =
  "border-neutral-200/90 focus:border-neutral-400 dark:border-white/[0.08] dark:focus:border-white/25";

const INPUT_ERROR_BORDER =
  "border-red-500/80 focus:border-red-500 dark:border-red-500/70 dark:focus:border-red-400";

/**
 * Interactive contact form submitting to `/api/contact` with custom inline
 * validation, copy-email button, and graceful fallback.
 */
export function ContactForm({ email: portfolioEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioEmail);
      setCopied(true);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains clickable.
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateName(name),
      email: validateEmail(email),
      message: validateMessage(message),
    };

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ??
            `Unable to send via form right now. Please write directly to ${portfolioEmail}.`,
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setSubmitState({
        status: "success",
        message:
          data.message ??
          "Message sent. Thanks for reaching out — I'll reply soon.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Network error while sending. Please write directly to ${portfolioEmail}.`,
      });
    }
  };

  return (
    <BlurFade delay={0.2}>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto mt-6 max-w-xl space-y-4 sm:mt-7"
      >
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-[13px] font-normal text-neutral-500 dark:text-neutral-400"
            >
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              onChange={(e) => {
                const next = e.target.value;
                setName(next);
                if (errors.name && !validateName(next)) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              className={`${INPUT_BASE_CLASSES} ${
                errors.name ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="text-xs text-red-600 dark:text-red-400"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-[13px] font-normal text-neutral-500 dark:text-neutral-400"
            >
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              value={email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              onChange={(e) => {
                const next = e.target.value;
                setEmail(next);
                if (errors.email && !validateEmail(next)) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              className={`${INPUT_BASE_CLASSES} ${
                errors.email ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="text-xs text-red-600 dark:text-red-400"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block text-[13px] font-normal text-neutral-500 dark:text-neutral-400"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Hi Tejesh, I'm working on... / We have an AI or software role for..."
            value={message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            onChange={(e) => {
              const next = e.target.value;
              setMessage(next);
              if (errors.message && !validateMessage(next)) {
                setErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            className={`resize-none leading-relaxed ${INPUT_BASE_CLASSES} ${
              errors.message ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="text-xs text-red-600 dark:text-red-400"
            >
              {errors.message}
            </p>
          )}
        </div>

        {submitState.status === "success" && (
          <p
            role="status"
            className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-700 dark:text-emerald-300"
          >
            {submitState.message}
          </p>
        )}

        {submitState.status === "error" && (
          <p
            role="alert"
            className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-300"
          >
            {submitState.message}
          </p>
        )}

        <div className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-neutral-500 dark:text-neutral-400">
            <span>or write to</span>
            <a
              href={`mailto:${portfolioEmail}`}
              className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-600 dark:hover:decoration-neutral-100"
            >
              {portfolioEmail}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200/90 px-2.5 py-1 text-[12px] text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-950 dark:border-white/[0.1] dark:text-neutral-400 dark:hover:border-white/25 dark:hover:text-neutral-100"
            >
              {copied ? (
                <>
                  <Check
                    className="size-3 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>Copied</span>
                </>
              ) : (
                <span>Copy email</span>
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#F5F4F0] dark:text-neutral-950"
          >
            <span>
              {submitState.status === "submitting"
                ? "Sending..."
                : "Send message"}
            </span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </BlurFade>
  );
}
