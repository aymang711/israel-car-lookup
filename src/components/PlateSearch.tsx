import { useEffect, useId, useRef, useState } from 'react';
import { Search, Loader2, History, AlertCircle } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { formatPlate, isValidPlate, sanitizePlate } from '../utils/plate';

interface PlateSearchProps {
  t: Translations;
  compact: boolean;
  loading: boolean;
  currentPlate?: string;
  recentPlates: string[];
  titleOverride?: string;
  descOverride?: string;
  onSearch: (plateDigits: string) => void;
  onClearRecent: () => void;
}

const VERIFIED_SAMPLES = [
  { digits: '36181801', labelKey: 'sampleOctavia' as const },
  { digits: '51932703', labelKey: 'sampleEv' as const },
  { digits: '55527103', labelKey: 'sampleMoto' as const },
  { digits: '1001160', labelKey: 'sampleRecall' as const },
];

export function PlateSearch({
  t,
  compact,
  loading,
  currentPlate,
  recentPlates,
  titleOverride,
  descOverride,
  onSearch,
  onClearRecent,
}: PlateSearchProps) {
  const [rawInput, setRawInput] = useState(currentPlate ? formatPlate(currentPlate) : '');
  const [interacted, setInteracted] = useState(false);
  const [showError, setShowError] = useState(false);
  const [announceText, setAnnounceText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const announceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputId = useId();
  const hintId = useId();
  const errorId = useId();

  useEffect(() => {
    if (currentPlate) {
      setRawInput(formatPlate(currentPlate));
      setShowError(false);
    }
  }, [currentPlate]);

  useEffect(() => {
    return () => {
      if (announceTimer.current) clearTimeout(announceTimer.current);
    };
  }, []);

  function syncValidation(value: string, announce: boolean) {
    const valid = isValidPlate(value);
    const shouldShow = interacted && !valid;
    setShowError(shouldShow);
    if (inputRef.current) {
      inputRef.current.setAttribute('aria-invalid', shouldShow ? 'true' : 'false');
    }
    if (shouldShow && announce) {
      if (announceTimer.current) clearTimeout(announceTimer.current);
      setAnnounceText('');
      announceTimer.current = setTimeout(() => setAnnounceText(t.plateError), 350);
    } else if (!shouldShow) {
      if (announceTimer.current) clearTimeout(announceTimer.current);
      setAnnounceText('');
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = sanitizePlate(e.target.value);
    const formatted = digits.length >= 5 ? formatPlate(digits) : digits;
    setRawInput(formatted);
    if (interacted) {
      syncValidation(digits, false);
    }
  }

  function handleBlur() {
    if (rawInput.trim() !== '') {
      setInteracted(true);
      const valid = isValidPlate(rawInput);
      setShowError(!valid);
      if (inputRef.current) {
        inputRef.current.setAttribute('aria-invalid', !valid ? 'true' : 'false');
      }
      if (!valid) {
        if (announceTimer.current) clearTimeout(announceTimer.current);
        setAnnounceText('');
        announceTimer.current = setTimeout(() => setAnnounceText(t.plateError), 400);
      }
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setInteracted(true);
    const digits = sanitizePlate(rawInput);
    if (!isValidPlate(digits)) {
      setShowError(true);
      if (inputRef.current) {
        inputRef.current.setAttribute('aria-invalid', 'true');
        inputRef.current.focus();
      }
      return;
    }
    setShowError(false);
    if (inputRef.current) {
      inputRef.current.setAttribute('aria-invalid', 'false');
    }
    onSearch(digits);
  }

  function handleQuickPick(digits: string) {
    setRawInput(formatPlate(digits));
    setInteracted(false);
    setShowError(false);
    if (inputRef.current) {
      inputRef.current.setAttribute('aria-invalid', 'false');
    }
    onSearch(digits);
  }

  const describedBy = showError ? `${hintId} ${errorId}` : hintId;

  const headingText = titleOverride ?? t.heroTitle;
  const descText = descOverride ?? t.heroDesc;

  return (
    <section className={`search-hero ${compact ? 'compact' : ''}`} aria-label={headingText}>
      {!compact && (
        <>
          <h1 className="hero-title">{headingText}</h1>
          <p className="hero-desc">{descText}</p>
        </>
      )}

      <form className="plate-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor={inputId} className="plate-label">
          {t.plateLabel}
        </label>
        <span id={hintId} className="plate-hint">
          {t.plateHint}
        </span>
        <div className="plate-row">
          <div className="plate-frame">
            <span className="plate-il-strip" aria-hidden="true">
              <span className="plate-il-text">IL</span>
              <span className="plate-il-sub">ישראל</span>
            </span>
            <input
              ref={inputRef}
              id={inputId}
              name="plate"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              className={`plate-input ${showError ? 'user-invalid-fallback' : ''}`}
              placeholder={t.platePlaceholder}
              value={rawInput}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid="false"
              aria-describedby={describedBy}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                <span>{t.searching}</span>
              </>
            ) : (
              <>
                <Search size={18} aria-hidden="true" />
                <span>{t.searchBtn}</span>
              </>
            )}
          </button>
        </div>

        <div id={errorId} className="error-msg" style={showError ? { display: 'flex' } : undefined}>
          <AlertCircle size={16} aria-hidden="true" />
          <span>{t.plateError}</span>
        </div>

        <div className="visually-hidden" aria-live="polite">
          {announceText}
        </div>
      </form>

      <div className="samples-block">
        <span className="samples-label">{t.quickTryLabel}</span>
        <div className="chip-list">
          {VERIFIED_SAMPLES.map((s) => (
            <button
              key={s.digits}
              type="button"
              className="chip-btn"
              onClick={() => handleQuickPick(s.digits)}
            >
              <span className="chip-plate">{formatPlate(s.digits)}</span>
              <span>{t[s.labelKey]}</span>
            </button>
          ))}
        </div>

        {recentPlates.length > 0 && (
          <>
            <div className="recent-header">
              <span className="samples-label">
                <History size={13} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: '0.25rem' }} aria-hidden="true" />
                {t.recentLabel}
              </span>
              <button type="button" className="text-link-btn" onClick={onClearRecent}>
                {t.clearRecent}
              </button>
            </div>
            <div className="chip-list">
              {recentPlates.map((digits) => (
                <button
                  key={digits}
                  type="button"
                  className="chip-btn"
                  onClick={() => handleQuickPick(digits)}
                >
                  <span className="chip-plate">{formatPlate(digits)}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
