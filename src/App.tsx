import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, CarFront, Loader2, SearchX } from 'lucide-react';
import { lookupVehicleByPlate } from './api/govClient';
import type { VehicleReport } from './api/types';
import { TRANSLATIONS } from './i18n/translations';
import type { Lang } from './i18n/translations';
import { isValidPlate, sanitizePlate } from './utils/plate';
import { Header } from './components/Header';
import { PlateSearch } from './components/PlateSearch';
import { VehicleHero } from './components/VehicleHero';
import { SpecsSection } from './components/SpecsSection';
import { SafetySection } from './components/SafetySection';
import { HistorySection } from './components/HistorySection';
import { RecallsSection } from './components/RecallsSection';
import { InsuranceAndCostsSection } from './components/InsuranceAndCostsSection';
import { VinSection } from './components/VinSection';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import { SourcesAccordion } from './components/SourcesAccordion';

const RECENT_KEY = 'luchit_recent_plates';
const THEME_KEY = 'luchit_theme';
const LANG_KEY = 'luchit_lang';

function loadInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'he') return saved;
  } catch {
    // ignore storage errors
  }
  return 'he';
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function loadRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string').slice(0, 6) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(loadInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [recentPlates, setRecentPlates] = useState<string[]>(loadRecent);

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<VehicleReport | null>(null);
  const [notFoundPlate, setNotFoundPlate] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastSearchedPlate, setLastSearchedPlate] = useState<string>('');

  const [pinned, setPinned] = useState<VehicleReport[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const runSearch = useCallback(async (rawDigits: string) => {
    const digits = sanitizePlate(rawDigits);
    if (!isValidPlate(digits)) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setErrorMsg(null);
    setNotFoundPlate(null);
    setLastSearchedPlate(digits);

    const url = new URL(window.location.href);
    url.searchParams.set('plate', digits);
    window.history.replaceState({}, '', url.toString());

    try {
      const result = await lookupVehicleByPlate(digits, controller.signal);
      if (controller.signal.aborted) return;

      if (!result) {
        setReport(null);
        setNotFoundPlate(digits);
      } else {
        setReport(result);
        setRecentPlates((prev) => {
          const next = [digits, ...prev.filter((p) => p !== digits)].slice(0, 6);
          try {
            localStorage.setItem(RECENT_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      setReport(null);
      setErrorMsg(err instanceof Error ? err.message : 'Network error');
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialPlate = params.get('plate');
    if (initialPlate && isValidPlate(initialPlate)) {
      void runSearch(initialPlate);
    }
    return () => {
      abortRef.current?.abort();
    };
  }, [runSearch]);

  function handleResetHome() {
    abortRef.current?.abort();
    setLoading(false);
    setReport(null);
    setNotFoundPlate(null);
    setErrorMsg(null);
    setLastSearchedPlate('');
    const url = new URL(window.location.href);
    url.searchParams.delete('plate');
    window.history.replaceState({}, '', url.toString());
  }

  function handleClearRecent() {
    setRecentPlates([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      // ignore
    }
  }

  function handleTogglePin(car: VehicleReport) {
    setPinned((prev) => {
      const exists = prev.some((p) => p.plateDigits === car.plateDigits);
      if (exists) return prev.filter((p) => p.plateDigits !== car.plateDigits);
      if (prev.length >= 2) return [prev[1], car];
      return [...prev, car];
    });
  }

  function handleRemovePinned(plateDigits: string) {
    setPinned((prev) => prev.filter((p) => p.plateDigits !== plateDigits));
  }

  const isCompact = Boolean(report || loading || notFoundPlate || errorMsg);
  const isCurrentPinned = report ? pinned.some((p) => p.plateDigits === report.plateDigits) : false;

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Header
        t={t}
        lang={lang}
        theme={theme}
        compareCount={pinned.length}
        onToggleLang={() => setLang((prev) => (prev === 'he' ? 'en' : 'he'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenCompare={() => setCompareOpen(true)}
        onResetHome={handleResetHome}
      />

      <main id="main-content" className="main-content container">
        <PlateSearch
          t={t}
          compact={isCompact}
          loading={loading}
          currentPlate={lastSearchedPlate || undefined}
          recentPlates={recentPlates}
          onSearch={runSearch}
          onClearRecent={handleClearRecent}
        />

        {loading && (
          <div className="state-card" role="status" aria-live="polite">
            <div className="state-icon">
              <Loader2 size={24} className="spin-icon" aria-hidden="true" />
            </div>
            <h2>{t.loadingTitle}</h2>
            <p>{t.loadingDesc}</p>
            <div className="skeleton-grid" aria-hidden="true">
              <div className="skeleton-bar" />
              <div className="skeleton-bar" />
              <div className="skeleton-bar" />
            </div>
          </div>
        )}

        {!loading && errorMsg && (
          <div className="state-card" role="alert">
            <div className="state-icon danger">
              <AlertTriangle size={24} aria-hidden="true" />
            </div>
            <h2>{t.errorTitle}</h2>
            <p>{t.errorDesc}</p>
            <p className="signal-sub mono" style={{ opacity: 0.8 }}>{errorMsg}</p>
            {lastSearchedPlate && (
              <button type="button" className="btn-primary" onClick={() => runSearch(lastSearchedPlate)}>
                {t.tryAgain}
              </button>
            )}
          </div>
        )}

        {!loading && notFoundPlate && (
          <div className="state-card" role="status">
            <div className="state-icon warn">
              <SearchX size={24} aria-hidden="true" />
            </div>
            <h2>{t.notFoundTitle}</h2>
            <p>{t.notFoundDesc}</p>
          </div>
        )}

        {!loading && !report && !notFoundPlate && !errorMsg && (
          <div className="signals-grid" style={{ maxInlineSize: '58rem', marginInline: 'auto', marginBlockStart: '2rem' }}>
            <div className="card" style={{ padding: '1.125rem' }}>
              <CarFront size={20} style={{ color: 'var(--accent)', marginBlockEnd: '0.5rem' }} aria-hidden="true" />
              <h2 style={{ fontSize: '0.95rem', fontWeight: 700, marginBlockEnd: '0.25rem' }}>
                {lang === 'he' ? '8 מאגרי רישוי פעילים והיסטוריים' : '8 Vehicle Registries'}
              </h2>
              <p className="signal-sub">
                {lang === 'he'
                  ? 'פרטי, מסחרי, דו-גלגלי, כבד, ציבורי, יבוא אישי, לא פעיל וביטול סופי.'
                  : 'Private, commercial, motorcycles, heavy trucks, public fleet, personal imports, inactive, and scrapped.'}
              </p>
            </div>
            <div className="card" style={{ padding: '1.125rem' }}>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginBlockEnd: '0.25rem', color: 'var(--accent)' }}>
                {lang === 'he' ? 'אגרת רישוי 2026 + ביטוח' : '2026 Fee + Insurance Intel'}
              </strong>
              <p className="signal-sub">
                {lang === 'he'
                  ? 'חישוב רשמי לפי קבוצת מחיר וגיל, מחירון יבואן, הנחות בטיחות וקישורים למרכזי הבדיקה.'
                  : 'Official April 2026 license fee calculation, original MSRP, ADAS discounts & official portals.'}
              </p>
            </div>
            <div className="card" style={{ padding: '1.125rem' }}>
              <strong style={{ display: 'block', fontSize: '0.95rem', marginBlockEnd: '0.25rem', color: 'var(--accent)' }}>
                {lang === 'he' ? 'ק״מ, ידיים, ריקולים ו-VIN' : 'Mileage, Hands, Recalls & VIN'}
              </strong>
              <p className="signal-sub">
                {lang === 'he'
                  ? 'ציר זמן בעלויות (ללא ספירת סוחר), קילומטראז׳ מול ממוצע ארצי, ריקולים פתוחים ופענוח שלדה.'
                  : 'Ownership timeline excluding dealers, km/yr benchmark, open safety recalls & VIN decoding.'}
              </p>
            </div>
          </div>
        )}

        {!loading && report && (
          <div className="report-stack">
            <VehicleHero
              report={report}
              t={t}
              lang={lang}
              isPinned={isCurrentPinned}
              onTogglePin={() => handleTogglePin(report)}
            />
            <RecallsSection report={report} t={t} />
            <InsuranceAndCostsSection report={report} t={t} lang={lang} />
            <HistorySection report={report} t={t} lang={lang} />
            <SpecsSection report={report} t={t} lang={lang} />
            <SafetySection report={report} t={t} />
            <VinSection report={report} t={t} lang={lang} />
            <SourcesAccordion report={report} t={t} lang={lang} />
          </div>
        )}

        <CompareBar
          pinned={pinned}
          t={t}
          onRemove={handleRemovePinned}
          onOpen={() => setCompareOpen(true)}
        />
      </main>

      <CompareModal
        open={compareOpen}
        pinned={pinned}
        t={t}
        lang={lang}
        onClose={() => setCompareOpen(false)}
        onRemove={handleRemovePinned}
        onClear={() => {
          setPinned([]);
          setCompareOpen(false);
        }}
      />

      <footer className="site-footer">
        <div className="container">{t.footerNote}</div>
      </footer>
    </div>
  );
}
