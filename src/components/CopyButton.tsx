import { useEffect, useRef, useState } from 'react';
import { Check, Copy, AlertCircle } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  ariaLabel: string;
  copiedLabel: string;
  failedLabel: string;
  label?: string;
  className?: string;
}

let lastSpokenMessage = '';

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export async function copyTextWithFallback(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    return legacyCopy(text);
  } catch {
    return legacyCopy(text);
  }
}

export function CopyButton({
  text,
  ariaLabel,
  copiedLabel,
  failedLabel,
  label,
  className = '',
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [tipText, setTipText] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    const ok = await copyTextWithFallback(text);
    setStatus(ok ? 'copied' : 'failed');

    let message = ok ? copiedLabel : failedLabel;
    // Append NBSP on consecutive identical announcements so VoiceOver announces repeats
    if (message === lastSpokenMessage) message += '\u00A0';
    lastSpokenMessage = message;

    setTipText('');
    requestAnimationFrame(() => setTipText(message));

    timerRef.current = setTimeout(() => {
      setStatus('idle');
      setTipText('');
    }, 2000);
  }

  return (
    <span className={`copy ${className}`}>
      <button
        type="button"
        className="copy-button"
        onClick={handleCopy}
        aria-label={label ? undefined : ariaLabel}
        data-copied={status === 'copied' ? '' : undefined}
        data-failed={status === 'failed' ? '' : undefined}
      >
        {status === 'copied' ? (
          <Check size={15} aria-hidden="true" />
        ) : status === 'failed' ? (
          <AlertCircle size={15} aria-hidden="true" />
        ) : (
          <Copy size={15} aria-hidden="true" />
        )}
        {label ? <span>{label}</span> : null}
      </button>
      <span className="copy-tip" role="status">
        {tipText}
      </span>
    </span>
  );
}
