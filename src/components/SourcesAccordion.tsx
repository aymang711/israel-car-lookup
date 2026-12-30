import { Database, ExternalLink } from 'lucide-react';
import { RESOURCE_META } from '../api/resources';
import type { VehicleReport } from '../api/types';
import type { Lang, Translations } from '../i18n/translations';

interface SourcesAccordionProps {
  report: VehicleReport;
  t: Translations;
  lang: Lang;
}

export function SourcesAccordion({ report, t, lang }: SourcesAccordionProps) {
  const okCount = report.sources.filter((s) => s.status === 'ok').length;

  return (
    <section className="card" aria-label={t.sectionsSources}>
      <details className="disclosure" style={{ marginBlockStart: 0 }}>
        <summary>
          <Database size={16} aria-hidden="true" />
          <span>
            {t.sourcesToggle} ({okCount}/{report.sources.length})
          </span>
        </summary>
        <div className="disclosure-body">
          <div className="sources-grid">
            {report.sources.map((src) => {
              const meta = RESOURCE_META[src.key];
              const tone =
                src.status === 'ok'
                  ? 'ok'
                  : src.status === 'error'
                    ? 'danger'
                    : src.status === 'skipped'
                      ? 'neutral'
                      : 'info';
              const statusLabel =
                src.status === 'ok'
                  ? t.sourceOk
                  : src.status === 'error'
                    ? t.sourceError
                    : src.status === 'skipped'
                      ? t.sourceSkipped
                      : t.sourceEmpty;

              return (
                <div key={src.key} className="source-row">
                  <a href={meta.datasetUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <span>{lang === 'he' ? meta.labelHe : meta.labelEn}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <span className={`badge ${tone}`}>{statusLabel}</span>
                </div>
              );
            })}
          </div>
          <p className="signal-sub" style={{ marginBlockStart: '0.85rem' }}>
            {t.sourcesDisclaimer}
          </p>
        </div>
      </details>
    </section>
  );
}
