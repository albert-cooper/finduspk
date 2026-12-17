import { useState, useRef, useEffect } from 'react';

interface LocaleOption {
  code: string;
  label: string;
  short: string;
  href: string;
}

interface Props {
  lang: string;
  options: LocaleOption[];
}

export default function LanguageSwitch({ lang, options }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (options.length <= 1) return null;

  const current = options.find((o) => o.code === lang) || options[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="h-9 px-2.5 sm:px-3 inline-flex shrink-0 items-center gap-1.5 border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer surface-control"
        aria-label="Switch language"
        aria-expanded={isOpen}
      >
        <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
          {current.short}
        </span>
        <span className="hidden xl:inline text-xs font-medium text-[var(--color-muted-foreground)]">
          / {current.label}
        </span>
        <svg
          className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-36 bg-[var(--color-card)] border border-[var(--color-border-strong)] shadow-xl z-50 surface-control overflow-hidden">
          {options.map((opt) => (
            <a
              key={opt.code}
              href={opt.href}
              className={`flex items-center justify-between px-3.5 py-2.5 text-xs border-b last:border-b-0 border-[var(--color-border)] hover:bg-[var(--color-surface)] transition-colors ${
                opt.code === lang
                  ? 'text-[var(--color-primary)] font-semibold bg-[var(--color-surface)]'
                  : 'text-[var(--color-foreground)]'
              }`}
              onClick={() => setIsOpen(false)}
            >
              <span>{opt.label}</span>
              <span className="font-mono text-[10px] tracking-wider uppercase opacity-75">
                {opt.short}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
