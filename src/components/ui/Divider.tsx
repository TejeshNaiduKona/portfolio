interface DividerProps {
  label?: string;
  className?: string;
}

/**
 * Hairline horizontal rule with optional monospace section label.
 */
export function Divider({ label, className = "" }: DividerProps) {
  if (!label) {
    return (
      <hr
        className={`h-px w-full border-0 bg-border ${className}`.trim()}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={`flex items-center gap-4 ${className}`.trim()}>
      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </div>
  );
}
