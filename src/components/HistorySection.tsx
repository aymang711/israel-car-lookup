import { History, Route, Users } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import { translateGovValue } from '../i18n/translations';
import type { Lang, Translations } from '../i18n/translations';
import { formatCkanDate, formatYearMonth } from '../utils/plate';

interface HistorySectionProps {
  report: VehicleReport;
  t: Translations;
  lang: Lang;
}

export function HistorySection({ report, t, lang }: HistorySectionProps) {
  const { mileageAnalysis, ownership } = report;

  const usageBadgeTone =
    mileageAnalysis.classification === 'low'
      ? 'ok'
      : mileageAnalysis.classification === 'high'
        ? 'warn'
        : 'info';

  const usageBadgeLabel =
    mileageAnalysis.classification === 'low'
      ? t.historyLow
      : mileageAnalysis.classification === 'high'
        ? t.historyHigh
        : t.historyNormal;

  let runningHand = 0;

  return (
    <section className="card" aria-labelledby="history-heading">
      <div className="section-header">
        <h2 id="history-heading" className="section-title">
          <History size={20} aria-hidden="true" />
          <span>{t.sectionsHistory}</span>
        </h2>
      </div>

      <div className="split-grid">
        {/* Odometer & structural changes */}
        <div className="meter-block" style={{ marginBlockStart: 0 }}>
          <div className="meter-header">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Route size={16} aria-hidden="true" />
              {t.historyOdoTitle}
            </strong>
            {mileageAnalysis.classification !== 'unknown' && (
              <span className={`badge ${usageBadgeTone}`}>{usageBadgeLabel}</span>
            )}
          </div>

          {mileageAnalysis.lastKm !== null ? (
            <>
              <div className="odo-big">
                {mileageAnalysis.lastKm.toLocaleString('en-US')} km
              </div>
              {mileageAnalysis.avgKmPerYear !== null && (
                <p className="signal-sub" style={{ marginBlockStart: '0.25rem' }}>
                  {t.historyAnnualAvg}:{' '}
                  <strong className="mono">
                    {mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} km/yr
                  </strong>{' '}
                  · {t.historyBenchmarkNote}
                </p>
              )}
            </>
          ) : (
            <div>
              <p style={{ fontWeight: 600 }}>{t.historyNoMileage}</p>
              <p className="signal-sub" style={{ marginBlockStart: '0.25rem' }}>
                {t.historyNoMileageNote}
              </p>
            </div>
          )}

          {report.historyMileage && (
            <>
              <div className="struct-chips">
                <span className={`badge ${mileageAnalysis.hasLpgConversion ? 'warn' : 'neutral'}`}>
                  {t.historyLpg}: {mileageAnalysis.hasLpgConversion ? t.yes : t.no}
                </span>
                <span className={`badge ${mileageAnalysis.hasColorChange ? 'warn' : 'neutral'}`}>
                  {t.historyColorChange}: {mileageAnalysis.hasColorChange ? t.yes : t.no}
                </span>
                <span className={`badge ${mileageAnalysis.hasTireSizeChange ? 'warn' : 'neutral'}`}>
                  {t.historyTireChange}: {mileageAnalysis.hasTireSizeChange ? t.yes : t.no}
                </span>
              </div>

              <div className="kv-list" style={{ marginBlockStart: '0.85rem' }}>
                {mileageAnalysis.originality && (
                  <div className="kv-row">
                    <span className="kv-label">{t.historyOriginality}</span>
                    <span className="kv-val">{translateGovValue(mileageAnalysis.originality, lang)}</span>
                  </div>
                )}
                {mileageAnalysis.firstRegistrationDate && (
                  <div className="kv-row">
                    <span className="kv-label">{t.historyFirstReg}</span>
                    <span className="kv-val mono">{formatCkanDate(mileageAnalysis.firstRegistrationDate)}</span>
                  </div>
                )}
                {mileageAnalysis.engineNumber && (
                  <div className="kv-row">
                    <span className="kv-label">{t.historyEngineNum}</span>
                    <span className="kv-val mono">{mileageAnalysis.engineNumber}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Ownership timeline */}
        <div className="meter-block" style={{ marginBlockStart: 0 }}>
          <div className="meter-header">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Users size={16} aria-hidden="true" />
              {t.historyOwnershipTitle}
            </strong>
            {ownership.records.length > 0 && (
              <span className="badge info">
                {t.historyHandsSummary
                  .replace('{hands}', String(ownership.privateHands))
                  .replace('{dealers}', String(ownership.dealerTransfers))}
              </span>
            )}
          </div>

          {ownership.records.length > 0 ? (
            <>
              <p className="signal-sub" style={{ marginBlockEnd: '0.75rem' }}>
                {t.historyDealerExcludedNote}
              </p>
              <ol className="timeline">
                {ownership.records.map((rec, idx) => {
                  const rawLabel = (rec.baalut ?? '').trim();
                  const isDealer = rawLabel.includes('סוחר');
                  const isFleet = rawLabel.includes('החכר') || rawLabel.includes('ליסינג') || rawLabel.includes('השכר');
                  if (!isDealer && rawLabel.length > 0) runningHand += 1;

                  return (
                    <li key={`${rec.baalut_dt}-${idx}`} className="timeline-item">
                      <span
                        className={`timeline-dot ${isDealer ? 'dealer' : isFleet ? 'warn' : ''}`}
                        aria-hidden="true"
                      />
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <strong>{translateGovValue(rawLabel, lang)}</strong>
                        <span className={`badge ${isDealer ? 'neutral' : isFleet ? 'warn' : 'ok'}`}>
                          {isDealer ? t.dealerBadge : t.handBadge.replace('{n}', String(runningHand))}
                        </span>
                      </span>
                      <span className="timeline-date">{formatYearMonth(rec.baalut_dt)}</span>
                    </li>
                  );
                })}
              </ol>
            </>
          ) : (
            <p className="signal-sub">{t.historyNoOwnership}</p>
          )}
        </div>
      </div>
    </section>
  );
}
