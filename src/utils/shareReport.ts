import type { VehicleReport } from '../api/types';
import type { Lang } from '../i18n/translations';
import type { BuyerConfidenceScore } from './buyerScore';
import { sanitizePlate } from './plate';

const DEFAULT_ORIGIN = 'https://luchit-il.cloud.run';

export function buildShareUrl(plateDigits: string, origin?: string): string {
  const digits = sanitizePlate(plateDigits);
  const base = origin && origin.startsWith('http') ? origin.replace(/\/+$/, '') : DEFAULT_ORIGIN;
  return `${base}/?plate=${digits}`;
}

export function buildShareSummary(
  report: VehicleReport,
  buyerScore: BuyerConfidenceScore,
  lang: Lang,
  shareUrl: string
): string {
  const { vehicle, testStatus, mileageAnalysis, ownership, recalls, licenseFee } = report;
  const makeModel = [vehicle.tozeret_nm, vehicle.kinuy_mishari || vehicle.degem_nm]
    .filter(Boolean)
    .join(' ');
  const year = vehicle.shnat_yitzur ? ` ${vehicle.shnat_yitzur}` : '';
  const verdictEmoji =
    buyerScore.verdict === 'good' ? '🟢' : buyerScore.verdict === 'caution' ? '🟡' : '🔴';

  if (lang === 'en') {
    const lines: string[] = [
      `*${makeModel || report.plateFormatted}${year}* (${report.plateFormatted})`,
      `${verdictEmoji} Buyer Score: ${buyerScore.score}/100`,
    ];

    if (report.isScrapped) {
      lines.push('⛔ Status: Scrapped (Final Cancellation)');
    } else if (testStatus.state === 'valid') {
      lines.push(
        `✅ Test: Valid${testStatus.daysRemaining !== null ? ` (${testStatus.daysRemaining}d left)` : ''}`
      );
    } else if (testStatus.state === 'expiring_soon') {
      lines.push(`⚠️ Test: Expiring soon (${testStatus.daysRemaining ?? 0}d left)`);
    } else if (testStatus.state === 'expired') {
      lines.push('⛔ Test: Expired');
    }

    if (mileageAnalysis.lastKm !== null) {
      const avgPart = mileageAnalysis.avgKmPerYear
        ? ` (~${mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} km/yr)`
        : '';
      lines.push(`🛣 Odometer: ${mileageAnalysis.lastKm.toLocaleString('en-US')} km${avgPart}`);
    }

    if (ownership.privateHands > 0) {
      const flags = [
        ownership.hadRental ? 'prior rental' : null,
        ownership.hadLeasing ? 'prior leasing' : null,
      ]
        .filter(Boolean)
        .join(', ');
      lines.push(`👤 Ownership: Hand ${ownership.privateHands}${flags ? ` (${flags})` : ''}`);
    }

    lines.push(
      recalls.length > 0
        ? `⚠️ Recalls: ${recalls.length} open safety recall(s)`
        : '✅ Recalls: None open'
    );

    if (licenseFee.totalAnnualFee !== null) {
      lines.push(`💰 2026 License Fee: ₪${licenseFee.totalAnnualFee.toLocaleString('en-US')}`);
    }

    lines.push('', `Full report on Luchit:`, shareUrl);
    return lines.join('\n');
  }

  const lines: string[] = [
    `*${makeModel || report.plateFormatted}${year}* (${report.plateFormatted})`,
    `${verdictEmoji} ציון ביטחון לקונה: ${buyerScore.score}/100`,
  ];

  if (report.isScrapped) {
    lines.push('⛔ סטטוס: ירד מהכביש (ביטול סופי)');
  } else if (testStatus.state === 'valid') {
    lines.push(
      `✅ טסט: בתוקף${testStatus.daysRemaining !== null ? ` (עוד ${testStatus.daysRemaining} ימים)` : ''}`
    );
  } else if (testStatus.state === 'expiring_soon') {
    lines.push(`⚠️ טסט: עומד לפוג (עוד ${testStatus.daysRemaining ?? 0} ימים)`);
  } else if (testStatus.state === 'expired') {
    lines.push('⛔ טסט: פג תוקף');
  }

  if (mileageAnalysis.lastKm !== null) {
    const avgPart = mileageAnalysis.avgKmPerYear
      ? ` (~${mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} ק״מ/שנה)`
      : '';
    lines.push(`🛣 קילומטראז׳: ${mileageAnalysis.lastKm.toLocaleString('en-US')} ק״מ${avgPart}`);
  }

  if (ownership.privateHands > 0) {
    const flags = [
      ownership.hadRental ? 'עבר השכרה' : null,
      ownership.hadLeasing ? 'עבר ליסינג' : null,
    ]
      .filter(Boolean)
      .join(', ');
    lines.push(`👤 בעלויות: יד ${ownership.privateHands}${flags ? ` (${flags})` : ''}`);
  }

  lines.push(
    recalls.length > 0 ? `⚠️ ריקולים: ${recalls.length} פתוחים!` : '✅ ריקולים: אין ריקול פתוח'
  );

  if (licenseFee.totalAnnualFee !== null) {
    lines.push(`💰 אגרת רישוי 2026: ₪${licenseFee.totalAnnualFee.toLocaleString('en-US')}`);
  }

  lines.push('', `לדוח המלא בלוחית:`, shareUrl);
  return lines.join('\n');
}

export function buildWhatsAppUrl(summaryText: string): string {
  return `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
}
