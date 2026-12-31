import type { VehicleReport } from '../api/types';

export type BuyerVerdict = 'good' | 'caution' | 'risk';
export type BuyerCheckTone = 'danger' | 'warning' | 'positive' | 'info';

export interface BuyerScoreItem {
  id: string;
  tone: BuyerCheckTone;
  delta: number;
  titleHe: string;
  titleEn: string;
  detailHe: string;
  detailEn: string;
}

export interface BuyerConfidenceScore {
  score: number;
  verdict: BuyerVerdict;
  redFlags: BuyerScoreItem[];
  warnings: BuyerScoreItem[];
  positives: BuyerScoreItem[];
  notes: BuyerScoreItem[];
  checkedCount: number;
}

export function evaluateBuyerConfidence(
  report: VehicleReport,
  referenceYear = 2026
): BuyerConfidenceScore {
  const { vehicle, wltp, ownership, mileageAnalysis, testStatus, recalls, registrySource } = report;

  let score = 100;
  const redFlags: BuyerScoreItem[] = [];
  const warnings: BuyerScoreItem[] = [];
  const positives: BuyerScoreItem[] = [];
  const notes: BuyerScoreItem[] = [];
  let checkedCount = 0;

  // 1. Registry / Road Status
  checkedCount += 1;
  if (report.isScrapped) {
    score -= 60;
    redFlags.push({
      id: 'scrapped',
      tone: 'danger',
      delta: -60,
      titleHe: 'הרכב ירד מהכביש (ביטול סופי)',
      titleEn: 'Vehicle Scrapped (Final Cancellation)',
      detailHe: 'אסור לרכישה לשימוש בכביש בישראל. בדקו את הרישום מול משרד הרישוי.',
      detailEn: 'Not legal for road registration in Israel. Verify with the Ministry of Transport.',
    });
  } else if (!report.isActive) {
    score -= 35;
    redFlags.push({
      id: 'inactive',
      tone: 'danger',
      delta: -35,
      titleHe: 'הרכב מופיע כלא פעיל במאגר הרישוי',
      titleEn: 'Vehicle Marked Inactive in Registry',
      detailHe: 'ייתכן שהרישיון הוקפא, לא חודש או שהרכב הורד זמנית מהכביש — בררו מול המוכר.',
      detailEn: 'Registration may be suspended or lapsed — clarify the reason with the seller.',
    });
  } else {
    positives.push({
      id: 'active',
      tone: 'positive',
      delta: 0,
      titleHe: 'רכב פעיל ורשום כחוק בכביש',
      titleEn: 'Active & Registered for Road Use',
      detailHe: 'מופיע במאגרי כלי הרכב הפעילים של משרד התחבורה.',
      detailEn: 'Listed in active Ministry of Transport registries.',
    });
  }

  // 2. Open Safety Recalls
  checkedCount += 1;
  if (recalls.length >= 2) {
    score -= 25;
    redFlags.push({
      id: 'recalls-multi',
      tone: 'danger',
      delta: -25,
      titleHe: `${recalls.length} קריאות שירות (ריקול) פתוחות`,
      titleEn: `${recalls.length} Open Safety Recalls`,
      detailHe: 'לא ניתן לחדש רישיון רכב (טסט) עד לביצוע התיקונים אצל היבואן המורשה (ללא עלות).',
      detailEn: 'Annual license renewal is blocked until resolved free of charge at an authorized importer.',
    });
  } else if (recalls.length === 1) {
    score -= 20;
    redFlags.push({
      id: 'recalls-one',
      tone: 'danger',
      delta: -20,
      titleHe: 'קריאת שירות (ריקול) פתוחה',
      titleEn: '1 Open Safety Recall',
      detailHe: 'דרשו מהמוכר לבצע את התיקון הבטיחותי אצל היבואן לפני העברת בעלות.',
      detailEn: 'Ask the seller to complete the free importer safety repair prior to transfer.',
    });
  } else {
    positives.push({
      id: 'recalls-clean',
      tone: 'positive',
      delta: 0,
      titleHe: 'ללא קריאות שירות (ריקול) פתוחות',
      titleEn: 'No Open Safety Recalls',
      detailHe: 'נבדק בזמן אמת מול מאגר הריקולים של משרד התחבורה.',
      detailEn: 'Verified live against the MoT open recall compliance database.',
    });
  }

  // 3. Test Validity
  checkedCount += 1;
  if (testStatus.state === 'expired') {
    score -= 25;
    redFlags.push({
      id: 'test-expired',
      tone: 'danger',
      delta: -25,
      titleHe: 'תוקף רישיון הרכב (טסט) פג',
      titleEn: 'Annual Inspection (Test) Expired',
      detailHe: 'אסור לנהוג ברכב ללא טסט בתוקף. קחו בחשבון עלות תיקונים ואגרה לפני קנייה.',
      detailEn: 'Driving without a valid test is illegal. Factor renewal fee & repairs into your offer.',
    });
  } else if (testStatus.state === 'expiring_soon') {
    score -= 6;
    warnings.push({
      id: 'test-soon',
      tone: 'warning',
      delta: -6,
      titleHe: `הטסט פג בעוד ${testStatus.daysRemaining ?? 0} ימים`,
      titleEn: `Test Expires in ${testStatus.daysRemaining ?? 0} Days`,
      detailHe: 'בקשו מהמוכר להעביר טסט לפני הקנייה או קזזו את עלות האגרה במחיר.',
      detailEn: 'Consider asking the seller to renew first or negotiate the license fee.',
    });
  } else if (testStatus.state === 'valid') {
    positives.push({
      id: 'test-valid',
      tone: 'positive',
      delta: 0,
      titleHe: 'טסט (רישיון רכב) בתוקף',
      titleEn: 'Valid Annual Test',
      detailHe:
        testStatus.daysRemaining !== null
          ? `נותרו ${testStatus.daysRemaining} ימים עד לחידוש הרישיון.`
          : 'הרישיון בתוקף לפי נתוני משרד התחבורה.',
      detailEn:
        testStatus.daysRemaining !== null
          ? `${testStatus.daysRemaining} days remaining before renewal.`
          : 'Registration is currently valid per MoT records.',
    });
  }

  // 4. Ownership History
  const ageYears =
    typeof vehicle.shnat_yitzur === 'number' && vehicle.shnat_yitzur > 1950
      ? Math.max(0, referenceYear - vehicle.shnat_yitzur)
      : null;

  checkedCount += 1;
  if (ownership.hadRental) {
    score -= 16;
    warnings.push({
      id: 'ownership-rental',
      tone: 'warning',
      delta: -16,
      titleHe: 'עבר של השכרה',
      titleEn: 'Prior Rental History',
      detailHe: 'השכרה גורמת לבלאי גבוה יותר ולהפחתה משמעותית במחירון — ודאו שמחיר העסקה משקף זאת.',
      detailEn: 'Rental cars carry higher wear and larger valuation deductions — ensure price reflects it.',
    });
  } else if (ownership.hadLeasing) {
    score -= 10;
    warnings.push({
      id: 'ownership-leasing',
      tone: 'warning',
      delta: -10,
      titleHe: 'עבר של ליסינג / החכר',
      titleEn: 'Prior Leasing History',
      detailHe: 'בדקו מסמך מקוריות מפורט (פרטי / תפעולי / מימוני) והפחתת מחירון תואמת.',
      detailEn: 'Verify leasing type (operational vs. financial) and corresponding price deduction.',
    });
  } else if (ownership.hadCompany) {
    score -= 6;
    warnings.push({
      id: 'ownership-company',
      tone: 'warning',
      delta: -6,
      titleHe: 'עבר של בעלות חברה',
      titleEn: 'Prior Company Ownership',
      detailHe: 'בדקו היסטוריית טיפולים במוסך מורשה לוודא תחזוקה סדירה.',
      detailEn: 'Request full service records to confirm regular maintenance.',
    });
  }

  const highHands =
    ownership.privateHands >= 5 ||
    (ageYears !== null && ageYears <= 6 && ownership.privateHands >= 4);

  if (highHands) {
    score -= 10;
    warnings.push({
      id: 'high-hands',
      tone: 'warning',
      delta: -10,
      titleHe: `מספר ידיים גבוה יחסית לגיל הרכב (יד ${ownership.privateHands})`,
      titleEn: `High Owner Count for Age (Hand ${ownership.privateHands})`,
      detailHe: 'החלפת ידיים תכופה עלולה להעיד על תקלות חוזרות או קושי במכירה — בדקו בקפידה במכון.',
      detailEn: 'Frequent ownership changes warrant a thorough mechanical inspection.',
    });
  } else if (
    ownership.privateHands > 0 &&
    ownership.privateHands <= 3 &&
    !ownership.hadRental &&
    !ownership.hadLeasing
  ) {
    positives.push({
      id: 'clean-ownership',
      tone: 'positive',
      delta: 0,
      titleHe: `בעלות נקייה ומספר ידיים נמוך (יד ${ownership.privateHands})`,
      titleEn: `Clean Ownership History (Hand ${ownership.privateHands})`,
      detailHe: 'ללא רישום של ליסינג או השכרה בהיסטוריית הבעלויות הפתוחה.',
      detailEn: 'No leasing or rental records found in the open ownership timeline.',
    });
  }

  if (ownership.currentlyDealer) {
    notes.push({
      id: 'dealer-note',
      tone: 'info',
      delta: 0,
      titleHe: 'רשום כעת על סוחר רכב (תו סחר)',
      titleEn: 'Currently Held by a Licensed Dealer',
      detailHe: 'העברה לסוחר אינה מוסיפה יד נוספת. בקשו היסטוריית טיפולים כתובה ודוח סליקה של INFOCAR.',
      detailEn: 'Dealer transfers do not add a hand. Request written service logs and an INFOCAR report.',
    });
  }

  // 5. Mileage Analysis
  if (mileageAnalysis.lastKm !== null) {
    checkedCount += 1;
    if (mileageAnalysis.avgKmPerYear !== null && mileageAnalysis.avgKmPerYear >= 28000) {
      score -= 18;
      redFlags.push({
        id: 'mileage-very-high',
        tone: 'danger',
        delta: -18,
        titleHe: `קילומטראז׳ חריג במיוחד (~${mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} ק״מ/שנה)`,
        titleEn: `Very High Annual Mileage (~${mileageAnalysis.avgKmPerYear.toLocaleString('en-US')} km/yr)`,
        detailHe: 'גבוה משמעותית מהממוצע בישראל (16,000 ק״מ/שנה). בדקו בלאי מכני וחשבו על ירידת הערך.',
        detailEn: 'Far above the Israeli 16,000 km/yr benchmark. Check mechanical wear & pricing closely.',
      });
    } else if (mileageAnalysis.classification === 'high') {
      score -= 12;
      warnings.push({
        id: 'mileage-high',
        tone: 'warning',
        delta: -12,
        titleHe: `נסועה שנתית גבוהה (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} ק״מ/שנה)`,
        titleEn: `Above-Average Mileage (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} km/yr)`,
        detailHe: 'מעל הממוצע הארצי (~16,000 ק״מ/שנה). מומלץ להתאים את מחיר הרכישה לבלאי.',
        detailEn: 'Above the ~16,000 km/yr benchmark. Negotiate price accordingly.',
      });
    } else if (mileageAnalysis.classification === 'low' || mileageAnalysis.classification === 'normal') {
      positives.push({
        id: 'mileage-ok',
        tone: 'positive',
        delta: 0,
        titleHe:
          mileageAnalysis.classification === 'low'
            ? `נסועה נמוכה (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} ק״מ/שנה)`
            : `נסועה תקינה וסבירה (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} ק״מ/שנה)`,
        titleEn:
          mileageAnalysis.classification === 'low'
            ? `Low Annual Mileage (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} km/yr)`
            : `Normal Annual Mileage (~${(mileageAnalysis.avgKmPerYear ?? 0).toLocaleString('en-US')} km/yr)`,
        detailHe: 'בטווח הרצוי ביחס לממוצע בישראל (~16,000 ק״מ/שנה).',
        detailEn: 'Within expected range compared to the ~16,000 km/yr Israeli average.',
      });
    }
  }

  // 6. Structural Modifications
  if (mileageAnalysis.hasStructuralChange) {
    checkedCount += 1;
    score -= 5;
    warnings.push({
      id: 'structural-change',
      tone: 'warning',
      delta: -5,
      titleHe: 'נרשם שינוי מבנה / צבע / צמיג / גפ״מ',
      titleEn: 'Recorded Structural Modification',
      detailHe: 'ודאו שכל שינוי מאושר ורשום כחוק ברישיון הרכב הפיזי ובפוליסת הביטוח.',
      detailEn: 'Confirm every modification matches the physical vehicle license and insurance policy.',
    });
  }

  // 7. Personal Import
  if (registrySource === 'personalImport') {
    checkedCount += 1;
    score -= 6;
    warnings.push({
      id: 'personal-import',
      tone: 'warning',
      delta: -6,
      titleHe: 'רכב ביבוא אישי',
      titleEn: 'Personal Import Vehicle',
      detailHe: 'בדקו היסטוריה מחו״ל (למשל Carfax), זמינות חלפים ועלות ביטוח מקיף מראש.',
      detailEn: 'Check overseas history (e.g., Carfax), parts availability, and insurance quotes upfront.',
    });
  }

  // 8. Safety Equipment Tier
  const safetyTier = wltp?.ramat_eivzur_betihuty ?? vehicle.ramat_eivzur_betihuty ?? null;
  if (safetyTier !== null) {
    checkedCount += 1;
    if (safetyTier >= 6) {
      positives.push({
        id: 'safety-tier-high',
        tone: 'positive',
        delta: 0,
        titleHe: `רמת אבזור בטיחותי גבוהה (${safetyTier}/8)`,
        titleEn: `High Safety Tier (${safetyTier}/8)`,
        detailHe: 'יתרון משמעותי בבטיחות ובפוטנציאל הנחה בביטוח חובה ומקיף.',
        detailEn: 'Strong safety systems and better mandatory/comprehensive insurance discount potential.',
      });
    } else if (safetyTier <= 1 && (vehicle.shnat_yitzur ?? 0) >= 2018) {
      score -= 5;
      warnings.push({
        id: 'safety-tier-low',
        tone: 'warning',
        delta: -5,
        titleHe: `רמת בטיחות בסיסית ביחס לשנתון (${safetyTier}/8)`,
        titleEn: `Basic Safety Tier for Model Year (${safetyTier}/8)`,
        detailHe: 'בדקו האם הותקנה מערכת בטיחות אקטיבית או התרעה בדיעבד.',
        detailEn: 'Check whether an aftermarket collision-warning system is installed.',
      });
    }
  }

  score = Math.max(0, Math.min(100, score));

  const verdict: BuyerVerdict =
    score >= 80 && redFlags.length === 0
      ? 'good'
      : score >= 55 && !report.isScrapped
        ? 'caution'
        : 'risk';

  return {
    score,
    verdict,
    redFlags,
    warnings,
    positives,
    notes,
    checkedCount,
  };
}
