import type { CSSProperties } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  Info,
  MessageCircle,
  OctagonAlert,
  ShieldCheck,
} from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Lang, Translations } from '../i18n/translations';
import type { BuyerConfidenceScore } from '../utils/buyerScore';
import { buildShareSummary, buildShareUrl, buildWhatsAppUrl } from '../utils/shareReport';

interface BuyerConfidenceCardProps {
  report: VehicleReport;
  buyerScore: BuyerConfidenceScore;
  t: Translations;
  lang: Lang;
}

export function BuyerConfidenceCard({ report, buyerScore, t, lang }: BuyerConfidenceCardProps) {
  const verdictLabel =
    buyerScore.verdict === 'good'
      ? t.buyerScoreGood
      : buyerScore.verdict === 'caution'
        ? t.buyerScoreCaution
        : t.buyerScoreRisk;

  const badgeTone =
    buyerScore.verdict === 'good' ? 'ok' : buyerScore.verdict === 'caution' ? 'warn' : 'danger';

  const shareUrl = buildShareUrl(report.plateDigits, window.location.origin);
  const waHref = buildWhatsAppUrl(buildShareSummary(report, buyerScore, lang, shareUrl));

  const ariaValueText = `${buyerScore.score} / 100 — ${verdictLabel}`;

  return (
    <section
      className={`card buyer-confidence-card ${buyerScore.verdict}`}
      aria-labelledby="buyer-score-heading"
    >
      <div className="confidence-layout">
        <div className="confidence-ring-col">
          <div className="progress-ring-wrapper">
            <progress
              value={buyerScore.score}
              max={100}
              aria-label={t.buyerScoreAriaLabel}
              aria-valuetext={ariaValueText}
              className={`progress-ring ${buyerScore.verdict}`}
              style={{ '--value': buyerScore.score } as CSSProperties}
            />
            <div className="progress-ring-content" aria-hidden="true">
              <span className="ring-score">{buyerScore.score}</span>
              <span className="ring-max">/100</span>
            </div>
          </div>
          <span className={`badge ${badgeTone}`}>{verdictLabel}</span>
        </div>

        <div className="confidence-body">
          <div className="section-header" style={{ marginBlockEnd: '0.625rem' }}>
            <h2 id="buyer-score-heading" className="section-title">
              {buyerScore.verdict === 'good' ? (
                <ShieldCheck size={20} style={{ color: 'var(--ok)' }} aria-hidden="true" />
              ) : buyerScore.verdict === 'caution' ? (
                <AlertTriangle size={20} style={{ color: 'var(--warn)' }} aria-hidden="true" />
              ) : (
                <OctagonAlert size={20} style={{ color: 'var(--danger)' }} aria-hidden="true" />
              )}
              <span>{t.buyerScoreTitle}</span>
            </h2>
          </div>

          <div className="confidence-items-grid">
            {buyerScore.redFlags.length > 0 && (
              <div className="confidence-group">
                <strong className="confidence-group-title danger">
                  {t.buyerScoreRedFlags} ({buyerScore.redFlags.length})
                </strong>
                {buyerScore.redFlags.map((item) => (
                  <div key={item.id} className="confidence-item danger">
                    <OctagonAlert size={16} aria-hidden="true" />
                    <div>
                      <span className="confidence-item-title">
                        {lang === 'he' ? item.titleHe : item.titleEn}
                      </span>
                      <span className="confidence-item-desc">
                        {lang === 'he' ? item.detailHe : item.detailEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {buyerScore.warnings.length > 0 && (
              <div className="confidence-group">
                <strong className="confidence-group-title warning">
                  {t.buyerScoreWarnings} ({buyerScore.warnings.length})
                </strong>
                {buyerScore.warnings.map((item) => (
                  <div key={item.id} className="confidence-item warning">
                    <AlertTriangle size={16} aria-hidden="true" />
                    <div>
                      <span className="confidence-item-title">
                        {lang === 'he' ? item.titleHe : item.titleEn}
                      </span>
                      <span className="confidence-item-desc">
                        {lang === 'he' ? item.detailHe : item.detailEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {buyerScore.positives.length > 0 && (
              <div className="confidence-group">
                <strong className="confidence-group-title positive">
                  {t.buyerScorePositives} ({buyerScore.positives.length})
                </strong>
                {buyerScore.positives.map((item) => (
                  <div key={item.id} className="confidence-item positive">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <div>
                      <span className="confidence-item-title">
                        {lang === 'he' ? item.titleHe : item.titleEn}
                      </span>
                      <span className="confidence-item-desc">
                        {lang === 'he' ? item.detailHe : item.detailEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {buyerScore.notes.length > 0 && (
              <div className="confidence-group">
                <strong className="confidence-group-title info">
                  {t.buyerScoreNotes} ({buyerScore.notes.length})
                </strong>
                {buyerScore.notes.map((item) => (
                  <div key={item.id} className="confidence-item info">
                    <Info size={16} aria-hidden="true" />
                    <div>
                      <span className="confidence-item-title">
                        {lang === 'he' ? item.titleHe : item.titleEn}
                      </span>
                      <span className="confidence-item-desc">
                        {lang === 'he' ? item.detailHe : item.detailEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="confidence-footer">
            <p className="signal-sub">{t.buyerScoreDisclaimer}</p>
            <div className="confidence-actions">
              <a href="#insurance-hub" className="btn-secondary">
                <ArrowDown size={15} aria-hidden="true" />
                <span>{t.buyerScoreCheckHub}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{t.shareVerdictWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
