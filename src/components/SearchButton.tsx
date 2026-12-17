interface Props {
  href: string;
  label: string;
}

export default function SearchButton({ href, label }: Props) {
  return (
    <a
      href={href}
      className="h-11 min-w-11 justify-center px-2.5 sm:px-3 inline-flex shrink-0 items-center gap-2 border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors surface-control"
      aria-label={label}
    >
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <span className="hidden sm:inline font-mono text-[11px] font-semibold tracking-wider uppercase">
        {label}
      </span>
    </a>
  );
}