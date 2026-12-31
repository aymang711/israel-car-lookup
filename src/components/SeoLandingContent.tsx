import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CalendarCheck,
  CarFront,
  Gauge,
  HelpCircle,
  ShieldAlert,
  Users,
} from 'lucide-react';
import type { Lang, Translations } from '../i18n/translations';
import { SEO_FAQ_ITEMS, SEO_ROUTES, getSeoRoute } from '../data/seoContent';
import type { SeoRouteKey } from '../data/seoContent';
import { formatPlate } from '../utils/plate';

interface SeoLandingContentProps {
  activeRoute: SeoRouteKey;
  lang: Lang;
  t: Translations;
  onNavigateRoute: (route: SeoRouteKey) => void;
  onTryPlate: (digits: string) => void;
}

const ROUTE_ICONS: Record<SeoRouteKey, typeof CarFront> = {
  home: CarFront,
  mileage: Gauge,
  test: CalendarCheck,
  fee: Banknote,
  recall: ShieldAlert,
  ownership: Users,
};

export function SeoLandingContent({
  activeRoute,
  lang,
  t,
  onNavigateRoute,
  onTryPlate,
}: SeoLandingContentProps) {
  const currentMeta = getSeoRoute(activeRoute);
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([SEO_FAQ_ITEMS[0].id]));

  const allExpanded = openIds.size === SEO_FAQ_ITEMS.length;

  function handleToggleAll() {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(SEO_FAQ_ITEMS.map((item) => item.id)));
    }
  }

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, key: SeoRouteKey) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigateRoute(key);
  }

  const BackIcon = lang === 'he' ? ArrowRight : ArrowLeft;

  return (
    <div className="seo-landing">
      {activeRoute !== 'home' && (
        <section className="card seo-guide-card" aria-labelledby="route-guide-heading">
          <div className="section-header" style={{ marginBlockEnd: '0.75rem' }}>
            <h2 id="route-guide-heading" className="section-title">
              <span>{lang === 'he' ? currentMeta.guideTitleHe : currentMeta.guideTitleEn}</span>
            </h2>
            <a
              href="/"
              className="btn-secondary"
              onClick={(e) => handleLinkClick(e, 'home')}
            >
              <BackIcon size={15} aria-hidden="true" />
              <span>{t.seoAllToolsBack}</span>
            </a>
          </div>
          <ul className="seo-guide-list">
            {(lang === 'he' ? currentMeta.guideBulletsHe : currentMeta.guideBulletsEn).map(
              (bullet, idx) => (
                <li key={idx}>{bullet}</li>
              )
            )}
          </ul>
          <div style={{ marginBlockStart: '1rem' }}>
            <button
              type="button"
              className="chip-btn"
              onClick={() => onTryPlate(currentMeta.samplePlate)}
            >
              <span>{t.seoTrySample}</span>
              <span className="chip-plate">{formatPlate(currentMeta.samplePlate)}</span>
            </button>
          </div>
        </section>
      )}

      <section aria-labelledby="seo-tools-heading">
        <div className="seo-section-head">
          <h2 id="seo-tools-heading">{t.seoToolsHeading}</h2>
          <p className="signal-sub">{t.seoToolsSub}</p>
        </div>
        <div className="seo-tools-grid">
          {SEO_ROUTES.map((route) => {
            const Icon = ROUTE_ICONS[route.key];
            const isCurrent = route.key === activeRoute;
            return (
              <a
                key={route.key}
                href={route.path}
                className={`card seo-tool-card ${isCurrent ? 'active' : ''}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, route.key)}
              >
                <span className="seo-tool-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <strong className="seo-tool-title">
                  {lang === 'he' ? route.cardTitleHe : route.cardTitleEn}
                </strong>
                <span className="signal-sub">
                  {lang === 'he' ? route.cardSubHe : route.cardSubEn}
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="card faq-section" aria-labelledby="seo-faq-heading">
        <div className="faq-header">
          <h2 id="seo-faq-heading" className="section-title">
            <HelpCircle size={20} aria-hidden="true" />
            <span>{t.seoFaqHeading}</span>
          </h2>
          <button
            type="button"
            className="btn-secondary"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
          >
            {allExpanded ? t.collapseAll : t.expandAll}
          </button>
        </div>

        <div className="faq-list">
          {SEO_FAQ_ITEMS.map((item) => {
            const isOpen = openIds.has(item.id);
            return (
              <details
                key={item.id}
                className="disclosure"
                open={isOpen}
                onToggle={(e) => {
                  const nextOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenIds((prev) => {
                    if (nextOpen && prev.has(item.id)) return prev;
                    if (!nextOpen && !prev.has(item.id)) return prev;
                    const next = new Set(prev);
                    if (nextOpen) next.add(item.id);
                    else next.delete(item.id);
                    return next;
                  });
                }}
              >
                <summary>{lang === 'he' ? item.questionHe : item.questionEn}</summary>
                <div className="disclosure-body">
                  <p className="faq-answer">
                    {lang === 'he' ? item.answerHe : item.answerEn}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
