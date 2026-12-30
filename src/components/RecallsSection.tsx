import { AlertTriangle, CheckCircle2, ExternalLink, Phone } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Translations } from '../i18n/translations';
import { formatCkanDate, normalizeWebsiteUrl } from '../utils/plate';

interface RecallsSectionProps {
  report: VehicleReport;
  t: Translations;
}

export function RecallsSection({ report, t }: RecallsSectionProps) {
  const { recalls } = report;

  return (
    <section className="card" aria-labelledby="recalls-heading">
      <div className="section-header">
        <h2 id="recalls-heading" className="section-title">
          <AlertTriangle size={20} aria-hidden="true" />
          <span>{t.sectionsRecalls}</span>
        </h2>
        <span className={`badge ${recalls.length > 0 ? 'danger' : 'ok'}`}>
          {recalls.length > 0
            ? t.openRecallsCount.replace('{n}', String(recalls.length))
            : t.noOpenRecalls}
        </span>
      </div>

      {recalls.length === 0 ? (
        <div className="recall-clean">
          <CheckCircle2 size={24} aria-hidden="true" />
          <div>
            <strong>{t.recallsCleanTitle}</strong>
            <p className="signal-sub">{t.recallsCleanDesc}</p>
          </div>
        </div>
      ) : (
        <div>
          <p style={{ fontWeight: 700, color: 'var(--danger)', marginBlockEnd: '0.75rem' }}>
            {t.recallsOpenTitle}
          </p>
          {recalls.map((rec) => {
            const website = normalizeWebsiteUrl(rec.importerWebsite);
            return (
              <article key={rec.recallId} className="recall-card">
                <div className="meter-header" style={{ marginBlockEnd: 0 }}>
                  <strong>{rec.category || rec.type || `${t.recallId} #${rec.recallId}`}</strong>
                  <span className="badge danger mono">
                    {t.recallId}: {rec.recallId}
                  </span>
                </div>
                {rec.description && <p>{rec.description}</p>}
                <div className="recall-meta">
                  {rec.openDate && (
                    <span>
                      {t.recallOpened}: <strong className="mono">{formatCkanDate(rec.openDate)}</strong>
                    </span>
                  )}
                  {rec.repairMethod && (
                    <span>
                      {t.recallRepair}: <strong>{rec.repairMethod}</strong>
                    </span>
                  )}
                  {rec.importerName && (
                    <span>
                      {t.recallImporter}: <strong>{rec.importerName}</strong>
                    </span>
                  )}
                  {rec.importerPhone && (
                    <a
                      href={`tel:${rec.importerPhone.replace(/[^\d+]/g, '')}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <Phone size={13} aria-hidden="true" />
                      <span className="mono">{rec.importerPhone}</span>
                    </a>
                  )}
                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      <span>{t.recallWebsite}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
