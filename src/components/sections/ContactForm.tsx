"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { BlurFade } from "@/components/motion/BlurFade";

interface ContactFormProps {
  email: string;
  linkedinUrl: string;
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
  "w-full rounded-lg border bg-neutral-50/70 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus:bg-white focus:outline-none dark:bg-neutral-900/60 dark:text-neutral-50 dark:placeholder:text-neutral-600 dark:focus:bg-neutral-900";

const INPUT_DEFAULT_BORDER =
  "border-neutral-200/90 focus:border-neutral-400 dark:border-neutral-800 dark:focus:border-neutral-600";

const INPUT_ERROR_BORDER =
  "border-red-500/80 focus:border-red-500 dark:border-red-500/70 dark:focus:border-red-400";

/**
 * Interactive contact form submitting to `/api/contact` with custom inline
 * validation, copy-email button, graceful fallback, and social links strip.
 */
export function ContactForm({
  email: portfolioEmail,
  linkedinUrl,
}: ContactFormProps) {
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

  const socialPills = [
    {
      label: "GitHub",
      href: "https://github.com/TejeshNaiduKona",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: linkedinUrl,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "https://x.com/ktejeshnaidu",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3 w-3"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      label: "Mail",
      href: `mailto:${portfolioEmail}`,
      icon: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      label: "Resume",
      href: "/resume.pdf",
      icon: <FileText className="h-3.5 w-3.5" aria-hidden="true" />,
    },
  ] as const;

  return (
    <div>
      <BlurFade delay={0.2}>
        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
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

          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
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

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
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
            className={`resize-y leading-relaxed ${INPUT_BASE_CLASSES} ${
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

        <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>or write to</span>
            <a
              href={`mailto:${portfolioEmail}`}
              className="font-mono text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900 dark:text-neutral-100 dark:decoration-neutral-700 dark:hover:decoration-neutral-100"
            >
              {portfolioEmail}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-200/90 bg-neutral-100/70 px-2 py-1 font-mono text-[11px] text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-white hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-neutral-50"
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
                <>
                  <Copy className="size-3" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <button
            type="submit"
            disabled={submitState.status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#F5F4F0] dark:text-neutral-950"
          >
            <span>
              {submitState.status === "submitting"
                ? "Sending..."
                : "Send message"}
            </span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
        </form>
      </BlurFade>

      <BlurFade delay={0.35}>
        <div className="mt-12 border-t border-dashed border-neutral-200 pt-10 text-center dark:border-neutral-800">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Or find me here
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {socialPills.map((item) => {
            const isNewTab =
              item.href.startsWith("http") || item.href === "/resume.pdf";
            return (
              <a
                key={item.label}
                href={item.href}
                target={isNewTab ? "_blank" : undefined}
                rel={isNewTab ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-2.5 rounded-full border border-neutral-200/90 bg-neutral-100/70 py-1.5 pl-1.5 pr-4 text-xs font-medium text-neutral-700 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-neutral-400/80 hover:bg-white hover:text-neutral-950 hover:shadow-sm motion-reduce:hover:translate-y-0 dark:border-white/[0.08] dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-white/25 dark:hover:bg-[#1B1B1B] dark:hover:text-white"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-200/75 text-neutral-700 transition-colors duration-200 group-hover:bg-neutral-200 group-hover:text-neutral-950 dark:bg-white/[0.07] dark:text-neutral-300 dark:group-hover:bg-white/[0.13] dark:group-hover:text-white">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                <ArrowUpRight
                  className="size-3.5 text-neutral-400 transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 dark:text-neutral-500 dark:group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
        </div>
      </BlurFade>
    </div>
  );
}
