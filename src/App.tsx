import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Loader2, SearchX } from 'lucide-react';
import { lookupVehicleByPlate } from './api/govClient';
import type { VehicleReport } from './api/types';
import { SEO_ROUTES, getSeoRoute, resolveSeoRoute } from './data/seoContent';
import type { SeoRouteKey } from './data/seoContent';
import { TRANSLATIONS } from './i18n/translations';
import type { Lang } from './i18n/translations';
import { evaluateBuyerConfidence } from './utils/buyerScore';
import { isValidPlate, sanitizePlate } from './utils/plate';
import { Header } from './components/Header';
import { PlateSearch } from './components/PlateSearch';
import { VehicleHero } from './components/VehicleHero';
import { BuyerConfidenceCard } from './components/BuyerConfidenceCard';
import { SpecsSection } from './components/SpecsSection';
import { SafetySection } from './components/SafetySection';
import { HistorySection } from './components/HistorySection';
import { RecallsSection } from './components/RecallsSection';
import { InsuranceAndCostsSection } from './components/InsuranceAndCostsSection';
import { VinSection } from './components/VinSection';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import { SourcesAccordion } from './components/SourcesAccordion';
import { SeoLandingContent } from './components/SeoLandingContent';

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
  const [activeRoute, setActiveRoute] = useState<SeoRouteKey>(() =>
    resolveSeoRoute(window.location.pathname)
  );

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<VehicleReport | null>(null);
  const [notFoundPlate, setNotFoundPlate] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastSearchedPlate, setLastSearchedPlate] = useState<string>('');

  const [pinned, setPinned] = useState<VehicleReport[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const t = TRANSLATIONS[lang];
  const currentRouteMeta = getSeoRoute(activeRoute);

  const buyerScore = useMemo(
    () => (report ? evaluateBuyerConfidence(report) : null),
    [report]
  );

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

  useEffect(() => {
    if (report) {
      const makeModel = [
        report.vehicle.tozeret_nm,
        report.vehicle.kinuy_mishari || report.vehicle.degem_nm,
      ]
        .filter(Boolean)
        .join(' ');
      document.title = `${report.plateFormatted}${makeModel ? ` — ${makeModel}` : ''} | ${t.appName}`;
    } else {
      document.title = lang === 'he' ? currentRouteMeta.titleHe : currentRouteMeta.titleEn;
    }
  }, [report, lang, currentRouteMeta, t.appName]);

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

    function handlePopState() {
      const nextRoute = resolveSeoRoute(window.location.pathname);
      setActiveRoute(nextRoute);
      const nextParams = new URLSearchParams(window.location.search);
      const nextPlate = nextParams.get('plate');
      if (nextPlate && isValidPlate(nextPlate)) {
        void runSearch(nextPlate);
      } else {
        abortRef.current?.abort();
        setLoading(false);
        setReport(null);
        setNotFoundPlate(null);
        setErrorMsg(null);
        setLastSearchedPlate('');
      }
    }

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      abortRef.current?.abort();
    };
  }, [runSearch]);

  function navigateRoute(routeKey: SeoRouteKey) {
    const target = getSeoRoute(routeKey);
    abortRef.current?.abort();
    setLoading(false);
    setReport(null);
    setNotFoundPlate(null);
    setErrorMsg(null);
    setLastSearchedPlate('');
    setActiveRoute(routeKey);
    window.history.pushState({}, '', target.path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleResetHome() {
    navigateRoute('home');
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
          titleOverride={lang === 'he' ? currentRouteMeta.h1He : currentRouteMeta.h1En}
          descOverride={lang === 'he' ? currentRouteMeta.descHe : currentRouteMeta.descEn}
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
          <SeoLandingContent
            activeRoute={activeRoute}
            lang={lang}
            t={t}
            onNavigateRoute={navigateRoute}
            onTryPlate={runSearch}
          />
        )}

        {!loading && report && buyerScore && (
          <div className="report-stack">
            <VehicleHero
              report={report}
              buyerScore={buyerScore}
              t={t}
              lang={lang}
              isPinned={isCurrentPinned}
              onTogglePin={() => handleTogglePin(report)}
            />
            <BuyerConfidenceCard report={report} buyerScore={buyerScore} t={t} lang={lang} />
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
        <div className="container">
          <nav className="footer-seo-links" aria-label={t.footerLinksLabel}>
            {SEO_ROUTES.map((route) => (
              <a
                key={route.key}
                href={route.path}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  navigateRoute(route.key);
                }}
              >
                {lang === 'he' ? route.cardTitleHe : route.cardTitleEn}
              </a>
            ))}
          </nav>
          <p>{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
