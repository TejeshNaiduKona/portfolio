import { Cpu, Database, Sparkles, Workflow } from "lucide-react";
import type { TechIconKey } from "@/data/stack";

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
}

/**
 * Lightweight 14x14 inline monochrome SVG brand icons (`currentColor`)
 * with crisp Lucide fallbacks for runtimes and data tools.
 */
export function TechIcon({ iconKey, className = "" }: TechIconProps) {
  const shared = `h-[14px] w-[14px] shrink-0 ${className}`.trim();

  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3 5.9 3 10.1s2.6 4 2.6 4h1.5v-1.9s-.1-2.6 2.6-2.6h4.4s2.5 0 2.5-2.4V4.5S17 2 11.9 2zm-2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s3.5.4 3.5-3.8-2.6-4-2.6-4h-1.5v1.9s.1 2.6-2.6 2.6H9.9s-2.5 0-2.5 2.4v2.7S7 22 12.1 22zm2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M3 3h18v18H3V3zm10.7 10.2v-1.3H8.2v1.3h2.1v5.6h1.4v-5.6h2zm4.8 4.4c0-1.3-.9-1.8-2.2-2.2-.9-.3-1.2-.5-1.2-.9 0-.4.3-.7.9-.7.6 0 1 .2 1.4.6l.8-1c-.5-.5-1.2-.8-2.1-.8-1.4 0-2.3.8-2.3 2 0 1.2.8 1.7 2.1 2.1.9.3 1.3.5 1.3 1 0 .5-.4.8-1.1.8-.8 0-1.4-.3-1.8-.8l-.9 1c.6.7 1.5 1.1 2.6 1.1 1.6 0 2.5-.9 2.5-2.2z" />
        </svg>
      );

    case "dart":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M5.5 6.5 12 3l6.5 3.5 2.5 5.5-5.5 9H8.5L3 14.5l2.5-8zm1.7 1.2L5.3 14l4.1 5h6.1l3.6-6.2-1.8-4.1L12 5.4 7.2 7.7z" />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M3 3h18v18H3V3zm9.4 13.7c0 1.3-.8 2-2 2-.9 0-1.5-.4-1.9-1l1-.7c.2.4.5.6.8.6.4 0 .7-.2.7-.8v-4.4h1.4v4.3zm5.9-.3c0-1.2-.7-1.7-2-2.2-.8-.3-1.1-.5-1.1-.9 0-.4.3-.6.8-.6.5 0 .9.2 1.2.6l1-.6c-.4-.7-1.2-1.1-2.2-1.1-1.3 0-2.2.8-2.2 1.9 0 1.2.7 1.7 1.9 2.1.8.3 1.2.5 1.2 1 0 .5-.4.8-1 .8-.7 0-1.2-.3-1.6-.9l-1.1.7c.5.9 1.4 1.4 2.6 1.4 1.5 0 2.5-.8 2.5-2.2z" />
        </svg>
      );

    case "sql":
      return <Database className={shared} aria-hidden="true" />;

    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M16.9 7.1a7 7 0 1 1-9.8 0l2.1-2.1 1.4 1.4-2.1 2.1a5 5 0 1 0 7 0 5 5 0 0 0-1.3-.9l.9-1.8a7 7 0 0 1 1.8 1.3zM14.5 5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
        </svg>
      );

    case "huggingface":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={shared}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
          <path d="M8.5 14.2a4.2 4.2 0 0 0 7 0" />
        </svg>
      );

    case "onnx":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={shared}
          aria-hidden="true"
        >
          <circle cx="8" cy="12" r="4" />
          <circle cx="16" cy="12" r="4" />
        </svg>
      );

    case "litert":
      return <Cpu className={shared} aria-hidden="true" />;

    case "ollama":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={shared}
          aria-hidden="true"
        >
          <path d="M7 10V5.5a1.5 1.5 0 0 1 3 0V8h4V5.5a1.5 1.5 0 0 1 3 0V10a5 5 0 0 1-10 0z" />
          <path d="M8 14.5V19a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4.5" />
        </svg>
      );

    case "agents":
      return <Workflow className={shared} aria-hidden="true" />;

    case "opencv":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          className={shared}
          aria-hidden="true"
        >
          <path d="M12 4.2a3.3 3.3 0 1 0 3.1 4.4" />
          <path d="M6.8 14a3.3 3.3 0 1 0 3.1 4.4" />
          <path d="M17.2 14a3.3 3.3 0 1 0 3.1 4.4" />
        </svg>
      );

    case "flutter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M13.5 2 4 11.5l2.9 2.9L19.3 2h-5.8zm0 9.6-5.2 5.2L13.5 22h5.8l-5.2-5.2 5.2-5.2h-5.8z" />
        </svg>
      );

    case "gemma":
      return <Sparkles className={shared} aria-hidden="true" />;

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 6.5 17.6L9.4 7.7v8.6H8V7h1.8l9.8 12.8A10 10 0 0 0 12 2zm3.2 5h1.5v6.4l-1.5-2V7z" />
        </svg>
      );

    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={shared}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.4-.9-1-2.1-2.1-4.6-2.1z" />
        </svg>
      );

    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.6 15.8v-4.6H8.6l4.8-7v4.6h2.8l-4.8 7z" />
        </svg>
      );

    case "nodejs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          className={shared}
          aria-hidden="true"
        >
          <polygon points="12 2.5 20.5 7.3 20.5 16.7 12 21.5 3.5 16.7 3.5 7.3" />
          <path d="M9.5 14.5V9.5l5 5V9.5" strokeLinecap="round" />
        </svg>
      );

    case "aws":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={shared}
          aria-hidden="true"
        >
          <path d="M6.5 14.5a3.5 3.5 0 0 1-.5-6.9 5.5 5.5 0 0 1 10.6-1.4A4 4 0 0 1 17.5 14" />
          <path d="M5 17.5c4.2 2.6 9.8 2.6 14 0" />
          <path d="m17 16.5 2 1-1.2 2" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M13 6h2.5v2.5H13V6zm-3.2 0h2.5v2.5H9.8V6zm0 3.2h2.5v2.5H9.8V9.2zm-3.2 0h2.5v2.5H6.6V9.2zm6.4 0h2.5v2.5H13V9.2zm9.3 2.7c-.5-.4-1.5-.5-2.2-.3-.2-.8-.7-1.5-1.4-2l-.4-.3-.3.4c-.4.6-.6 1.4-.4 2.1.1.4.3.9.6 1.2-.5.2-1 .3-1.6.3H3.1l-.1.6c-.2 1.6.2 3.2 1.2 4.5 1.1 1.4 2.8 2.1 5 2.1 4.5 0 8-2.1 9.6-6 .7 0 2.1 0 2.9-1.4.1-.1.3-.6.4-.8l.2-.4-.3-.2z" />
        </svg>
      );

    case "git":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={shared}
          aria-hidden="true"
        >
          <circle cx="6.5" cy="6.5" r="2" />
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="17.5" cy="12" r="2" />
          <path d="M6.5 8.5v7M8.5 6.5h4a3 3 0 0 1 3 3v.5" />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={shared} aria-hidden="true">
          <path d="M12 4 21.5 20h-19L12 4z" />
        </svg>
      );
  }
}
