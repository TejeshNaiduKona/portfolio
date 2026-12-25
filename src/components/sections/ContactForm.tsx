"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BlurFade } from "@/components/motion/BlurFade";
import { copyTextToClipboard } from "@/lib/clipboard";
import { EASE_SWISS } from "@/lib/motion";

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
  | { status: "sent" }
  | { status: "error"; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length === 0) return "Tell me your name.";
  if (trimmed.length > 100) return "Please keep your name under 100 characters.";
  return undefined;
}

function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)
    ? "I need a valid email to reply."
    : undefined;
}

function validateMessage(value: string): string | undefined {
  const trimmed = value.trim();
  if (trimmed.length < 10) return "Write a little more (10+ characters).";
  if (trimmed.length > 2000) {
    return "Please keep your message under 2,000 characters.";
  }
  return undefined;
}

const INPUT_BASE_CLASSES =
  "w-full rounded-xl border bg-neutral-100/70 px-3.5 py-2.5 text-[14px] text-neutral-950 placeholder:text-neutral-400 transition-colors focus:bg-white focus:outline-none dark:bg-white/[0.04] dark:text-neutral-50 dark:placeholder:text-neutral-500 dark:focus:bg-white/[0.06]";

const INPUT_DEFAULT_BORDER =
  "border-neutral-200/90 focus:border-neutral-400 dark:border-white/[0.08] dark:focus:border-white/25";

const INPUT_ERROR_BORDER =
  "border-red-500/80 focus:border-red-500 dark:border-red-500/70 dark:focus:border-red-400";

/**
 * Interactive contact form submitting directly to Web3Forms from the browser
 * with custom inline validation, botcheck honeypot, and email fallback.
 */
export function ContactForm({ email: portfolioEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (submitState.status !== "sent") return;
    const timer = window.setTimeout(() => {
      setSubmitState({ status: "idle" });
      setSubmittedName("");
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [submitState.status]);

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(portfolioEmail);
    if (ok) {
      setCopied(true);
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

    if (botcheck) {
      setSubmittedName(name.trim());
      setName("");
      setEmail("");
      setMessage("");
      setSubmitState({ status: "sent" });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitState({
        status: "error",
        message: `Direct form delivery is not configured yet. Please write directly to ${portfolioEmail}.`,
      });
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio Inquiry from ${trimmedName}`,
          botcheck,
        }),
        signal: AbortSignal.timeout(8000),
      });

      const rawText = await response.text();
      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = JSON.parse(rawText) as { success?: boolean; message?: string };
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        setSubmitState({
          status: "error",
          message:
            data?.message ??
            `Unable to send via form right now. Please write directly to ${portfolioEmail}.`,
        });
        return;
      }

      setSubmittedName(trimmedName);
      setName("");
      setEmail("");
      setMessage("");
      setSubmitState({ status: "sent" });
    } catch {
      setSubmitState({
        status: "error",
        message: `Unable to reach mail delivery service. Please write directly to ${portfolioEmail}.`,
      });
    }
  };

  const transition = shouldReduceMotion
    ? { duration: 0.18 }
    : { duration: 0.28, ease: EASE_SWISS };

  const motionProps = shouldReduceMotion
    ? {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition,
    }
    : {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition,
    };

  return (
    <BlurFade delay={0.2}>
      <AnimatePresence mode="wait" initial={false}>
        {submitState.status === "sent" ? (
          <motion.div
            key="contact-confirmation"
            role="status"
            aria-live="polite"
            {...motionProps}
            className="mx-auto mt-6 flex min-h-[340px] max-w-xl flex-col items-center justify-center px-4 text-center sm:mt-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Check className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-[21px] font-semibold tracking-tight text-neutral-950 sm:text-[22px] dark:text-white">
              Thanks, {submittedName || "friend"}! Your message is on its way.
            </h2>
            <p className="mt-2 text-[15px] text-neutral-600 dark:text-neutral-400">
              I read every message and will reply to your email.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            {...motionProps}
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-6 max-w-xl space-y-4 sm:mt-7"
          >
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              aria-hidden="true"
            />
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
                  className={`${INPUT_BASE_CLASSES} ${errors.name ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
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
                  className={`${INPUT_BASE_CLASSES} ${errors.email ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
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
                className={`resize-none leading-relaxed ${INPUT_BASE_CLASSES} ${errors.message ? INPUT_ERROR_BORDER : INPUT_DEFAULT_BORDER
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
          </motion.form>
        )}
      </AnimatePresence>
    </BlurFade>
  );
}
