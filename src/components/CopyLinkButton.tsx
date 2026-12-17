import { useState, useEffect, useRef } from 'react';
import { Link, Check } from 'lucide-react';

interface CopyLinkButtonProps {
  url: string;
  label: string;
  copiedLabel: string;
}

export default function CopyLinkButton({ url, label, copiedLabel }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="h-9 px-3 inline-flex items-center gap-2 border border-[var(--color-border)] bg-[var(--color-card)] font-mono text-xs uppercase tracking-wider text-[var(--color-foreground)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors cursor-pointer surface-control"
      aria-label={label}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[var(--color-primary)]" />
          <span className="text-[var(--color-primary)] font-semibold">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Link className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
