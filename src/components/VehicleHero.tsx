import {
  Printer,
  Scale,
  ShieldCheck,
  ShieldAlert,
  Ban,
  AlertTriangle,
  MessageCircle,
} from 'lucide-react';
import type { VehicleReport } from '../api/types';
import { getColorHex, translateGovValue } from '../i18n/translations';
import type { Lang, Translations } from '../i18n/translations';
import type { BuyerConfidenceScore } from '../utils/buyerScore';
import { formatCkanDate, formatYearMonth } from '../utils/plate';
import { buildShareSummary, buildShareUrl, buildWhatsAppUrl } from '../utils/shareReport';
import { CopyButton } from './CopyButton';

interface VehicleHeroProps {
  report: VehicleReport;
  buyerScore: BuyerConfidenceScore;
  t: Translations;
  lang: Lang;
  isPinned: boolean;
  onTogglePin: () => void;
}

export function VehicleHero({ report, buyerScore, t, lang, isPinned, onTogglePin }: VehicleHeroProps) {
  const { vehicle, testStatus, recalls, ownership, mileageAnalysis, disabledPermit } = report;

  const makeModel = [vehicle.tozeret_nm, vehicle.kinuy_mishari || vehicle.degem_nm]
    .filter(Boolean)
    .join(' ');
  const statusTone = report.isScrapped ? 'danger' : report.isActive ? 'ok' : 'warn';
  const statusLabel = report.isScrapped
    ? t.statusScrapped
    : report.isActive
      ? t.statusActive
      : t.statusInactive;

  const shareUrl = buildShareUrl(report.plateDigits, window.location.origin);
  const waHref = buildWhatsAppUrl(buildShareSummary(report, buyerScore, lang, shareUrl));

  const testTone =
    testStatus.state === 'valid'
      ? 'ok'
      : testStatus.state === 'expiring_soon'
        ? 'warn'
        : testStatus.state === 'expired'
          ? 'danger'
          : '';

  const testHeadline =
    testStatus.state === 'valid'
      ? t.testValid
      : testStatus.state === 'expiring_soon'
        ? t.testExpiring
        : testStatus.state === 'expired'
          ? t.testExpired
          : t.testUnknown;

  const testSub =
    testStatus.daysRemaining !== null
      ? testStatus.daysRemaining >= 0
        ? `${formatCkanDate(testStatus.validUntilDate)} (${t.daysLeft.replace('{n}', String(testStatus.daysRemaining))})`
        : `${formatCkanDate(testStatus.validUntilDate)} (${t.daysAgo.replace('{n}', String(Math.abs(testStatus.daysRemaining)))})`
      : testStatus.validUntilDate
        ? formatCkanDate(testStatus.validUntilDate)
        : t.noData;

  return (
    <section className="hero-card" aria-label={makeModel}>
      <div className="hero-top">
        <div className="hero-identity">
          <div className="hero-plate-line">
            <span className="mini-plate">
              <span className="mini-plate-il">IL</span>
              <span className="mini-plate-num">{report.plateFormatted}</span>
            </span>
            <CopyButton
              text={report.plateDigits}
              ariaLabel={t.copyPlate}
              copiedLabel={t.copied}
              failedLabel={t.copyFailed}
            />
            <span className={`badge ${statusTone}`}>
              {report.isScrapped ? (
                <Ban size={13} aria-hidden="true" />
              ) : report.isActive ? (
                <ShieldCheck size={13} aria-hidden="true" />
              ) : (
                <AlertTriangle size={13} aria-hidden="true" />
              )}
              <span>{statusLabel}</span>
            </span>
            <span className="badge info">{t.registryLabels[report.registrySource]}</span>
          </div>

          <h1 className="hero-title-main">{makeModel || report.plateFormatted}</h1>

          <div className="hero-subtitle-line">
            {vehicle.shnat_yitzur && <strong>{vehicle.shnat_yitzur}</strong>}
            {vehicle.ramat_gimur && <span>{vehicle.ramat_gimur}</span>}
            {vehicle.sug_delek_nm && <span>{translateGovValue(vehicle.sug_delek_nm, lang)}</span>}
            {vehicle.tzeva_rechev && (
              <span>
                <span
                  className="color-swatch"
                  style={{ backgroundColor: getColorHex(vehicle.tzeva_rechev) }}
                  aria-hidden="true"
                />
                {translateGovValue(vehicle.tzeva_rechev, lang)}
              </span>
            )}
            {vehicle.moed_aliya_lakvish && (
              <span className="mono">{formatYearMonth(vehicle.moed_aliya_lakvish)}</span>
            )}
          </div>
        </div>

        <div className="hero-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>{t.shareWhatsApp}</span>
          </a>
          <CopyButton
            text={shareUrl}
            ariaLabel={t.copyShareLink}
            copiedLabel={t.copied}
            failedLabel={t.copyFailed}
            label={t.copyLink}
          />
          <button
            type="button"
            className={`btn-secondary ${isPinned ? 'active' : ''}`}
            onClick={onTogglePin}
          >
            <Scale size={16} aria-hidden="true" />
            <span>{isPinned ? t.pinned : t.pinCompare}</span>
          </button>
          <button type="button" className="btn-secondary" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" />
            <span>{t.printReport}</span>
          </button>
        </div>
      </div>

      <div className="signals-grid" aria-label={t.keySignalsTitle}>
        <div className={`signal-tile ${testTone}`}>
          <span className="signal-label">{t.signalTest}</span>
          <span className="signal-value">{testHeadline}</span>
          <span className="signal-sub">{testSub}</span>
        </div>

        <div className={`signal-tile ${recalls.length > 0 ? 'danger' : 'ok'}`}>
          <span className="signal-label">{t.signalRecalls}</span>
          <span className="signal-value">
            {recalls.length > 0 ? (
              <>
                <ShieldAlert size={16} style={{ display: 'inline', verticalAlign: 'middle', marginInlineEnd: '0.25rem' }} aria-hidden="true" />
                {t.openRecallsCount.replace('{n}', String(recalls.length))}
              </>
            ) : (
              t.noOpenRecalls
            )}
          </span>
          <span className="signal-sub">data.gov.il</span>
        </div>

        <div className="signal-tile">
          <span className="signal-label">{t.signalHands}</span>
          <span className="signal-value">
            {ownership.privateHands > 0
              ? t.handCountValue.replace('{n}', String(ownership.privateHands))
              : t.noData}
          </span>
          <span className="signal-sub">
            {ownership.currentlyDealer
              ? t.dealerBadge
              : vehicle.baalut
                ? translateGovValue(vehicle.baalut, lang)
                : '—'}
          </span>
        </div>

        <div className="signal-tile">
          <span className="signal-label">{t.signalOdometer}</span>
          <span className="signal-value mono">
            {mileageAnalysis.lastKm !== null
              ? `${mileageAnalysis.lastKm.toLocaleString('en-US')} km`
              : t.noData}
          </span>
          <span className="signal-sub">
            {mileageAnalysis.avgKmPerYear !== null
              ? `~${mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} km/yr`
              : '—'}
          </span>
        </div>

        {disabledPermit && (
          <div className="signal-tile warn">
            <span className="signal-label">{t.signalDisabled}</span>
            <span className="signal-value">{t.yes}</span>
            <span className="signal-sub">{formatCkanDate(disabledPermit['TAARICH HAFAKAT TAG'])}</span>
          </div>
        )}

        {mileageAnalysis.hasStructuralChange && (
          <div className="signal-tile warn">
            <span className="signal-label">{t.signalStructural}</span>
            <span className="signal-value">{t.yes}</span>
            <span className="signal-sub">
              {[
                mileageAnalysis.hasLpgConversion ? t.historyLpg : null,
                mileageAnalysis.hasColorChange ? t.historyColorChange : null,
                mileageAnalysis.hasTireSizeChange ? t.historyTireChange : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
