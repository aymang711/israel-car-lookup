import type {
  ActivePrivateRecord,
  EnrichedRecall,
  HistoryMileageRecord,
  InsuranceFactor,
  InsuranceProfile,
  LicenseFeeEstimate,
  MileageAnalysis,
  OwnershipRecord,
  OwnershipSummary,
  RegistrySource,
  SafetyRetrofitRecord,
  TestStatus,
  WltpRecord,
} from '../api/types';

export const ISRAEL_AVG_KM_PER_YEAR = 16000;

export function analyzeOwnership(
  records: OwnershipRecord[],
  currentBaalut?: string | null
): OwnershipSummary {
  const sorted = [...records].sort((a, b) => (a.baalut_dt ?? 0) - (b.baalut_dt ?? 0));

  let privateHands = 0;
  let dealerTransfers = 0;
  let hadLeasing = false;
  let hadRental = false;
  let hadCompany = false;

  for (const row of sorted) {
    const label = (row.baalut ?? '').trim();
    if (label.includes('סוחר')) {
      dealerTransfers += 1;
    } else if (label.length > 0) {
      privateHands += 1;
    }
    if (label.includes('החכר') || label.includes('ליסינג')) hadLeasing = true;
    if (label.includes('השכר')) hadRental = true;
    if (label.includes('חברה')) hadCompany = true;
  }

  const latestLabel = sorted.length > 0
    ? (sorted[sorted.length - 1].baalut ?? '').trim()
    : (currentBaalut ?? '').trim();

  if (currentBaalut?.includes('החכר') || currentBaalut?.includes('ליסינג')) hadLeasing = true;
  if (currentBaalut?.includes('השכר')) hadRental = true;
  if (currentBaalut?.includes('חברה')) hadCompany = true;

  return {
    records: sorted,
    privateHands,
    dealerTransfers,
    hadLeasing,
    hadRental,
    hadCompany,
    currentlyDealer: latestLabel.includes('סוחר'),
    firstOwnerType: sorted[0]?.baalut?.trim() ?? null,
  };
}

export function analyzeMileage(
  history: HistoryMileageRecord | null,
  modelYear: number | null | undefined,
  firstRoadDate?: string | null,
  referenceDate = new Date('2026-12-30T12:00:00Z')
): MileageAnalysis {
  const lastKm =
    history?.kilometer_test_aharon !== null &&
    history?.kilometer_test_aharon !== undefined &&
    history.kilometer_test_aharon >= 0
      ? history.kilometer_test_aharon
      : null;

  let ageYears: number | null = null;
  const dateStr = history?.rishum_rishon_dt ?? firstRoadDate ?? null;
  if (dateStr) {
    const parsed = new Date(dateStr.length === 7 || /^\d{4}-\d{1,2}$/.test(dateStr) ? `${dateStr}-01` : dateStr);
    if (!Number.isNaN(parsed.getTime())) {
      const diffYears = (referenceDate.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
      if (diffYears > 0.25) ageYears = diffYears;
    }
  }
  if (ageYears === null && modelYear) {
    ageYears = Math.max(1, referenceDate.getUTCFullYear() - modelYear);
  }

  let avgKmPerYear: number | null = null;
  let classification: MileageAnalysis['classification'] = 'unknown';

  if (lastKm !== null && ageYears !== null && ageYears > 0) {
    avgKmPerYear = Math.round(lastKm / ageYears);
    if (avgKmPerYear < 12000) classification = 'low';
    else if (avgKmPerYear <= 20000) classification = 'normal';
    else classification = 'high';
  }

  const hasLpgConversion = history?.gapam_ind === 1;
  const hasColorChange = history?.shnui_zeva_ind === 1;
  const hasTireSizeChange = history?.shinui_zmig_ind === 1;
  const hasStructuralChange =
    history?.shinui_mivne_ind === 1 || hasLpgConversion || hasColorChange || hasTireSizeChange;

  return {
    lastKm,
    avgKmPerYear,
    classification,
    hasStructuralChange,
    hasLpgConversion,
    hasColorChange,
    hasTireSizeChange,
    firstRegistrationDate: history?.rishum_rishon_dt ?? null,
    originality: history?.mkoriut_nm?.trim() || null,
    engineNumber: history?.mispar_manoa?.trim() || null,
  };
}

export function evaluateTestStatus(
  vehicle: ActivePrivateRecord,
  referenceDate = new Date('2026-12-30T12:00:00Z')
): TestStatus {
  const lastTestDate = vehicle.mivchan_acharon_dt ?? null;
  const validUntilDate = vehicle.tokef_dt ?? null;

  if (!validUntilDate) {
    return { lastTestDate, validUntilDate: null, daysRemaining: null, state: 'unknown' };
  }

  const target = new Date(validUntilDate);
  if (Number.isNaN(target.getTime())) {
    return { lastTestDate, validUntilDate, daysRemaining: null, state: 'unknown' };
  }

  const todayStart = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );
  const targetStart = Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), target.getUTCDate());
  const daysRemaining = Math.round((targetStart - todayStart) / (1000 * 60 * 60 * 24));

  let state: TestStatus['state'] = 'valid';
  if (daysRemaining < 0) state = 'expired';
  else if (daysRemaining <= 45) state = 'expiring_soon';

  return { lastTestDate, validUntilDate, daysRemaining, state };
}

export function buildInsuranceProfile(params: {
  registrySource: RegistrySource;
  vehicle: ActivePrivateRecord;
  wltp: WltpRecord | null;
  ownership: OwnershipSummary;
  mileage: MileageAnalysis;
  recalls: EnrichedRecall[];
  safetyRetrofit: SafetyRetrofitRecord | null;
  licenseFee: LicenseFeeEstimate;
  importerMsrp: number | null;
  testStatus: TestStatus;
}): InsuranceProfile {
  const {
    registrySource,
    vehicle,
    wltp,
    ownership,
    mileage,
    recalls,
    safetyRetrofit,
    licenseFee,
    importerMsrp,
    testStatus,
  } = params;

  const factors: InsuranceFactor[] = [];
  const safetyTier = wltp?.ramat_eivzur_betihuty ?? vehicle.ramat_eivzur_betihuty ?? null;

  let safetyDiscountTier: InsuranceProfile['safetyDiscountTier'] = 'unknown';
  if (safetyTier !== null && safetyTier >= 6) {
    safetyDiscountTier = 'high';
    factors.push({
      id: 'safety-high',
      severity: 'positive',
      titleHe: `רמת אבזור בטיחותי גבוהה (${safetyTier}/8)`,
      titleEn: `High Safety Equipment Tier (${safetyTier}/8)`,
      detailHe: 'מערכות ADAS מתקדמות עשויות להוזיל משמעותית את ביטוח החובה והמקיף.',
      detailEn: 'Advanced ADAS features typically qualify for notable mandatory & comprehensive insurance discounts.',
    });
  } else if (safetyTier !== null && safetyTier >= 3) {
    safetyDiscountTier = 'medium';
    factors.push({
      id: 'safety-mid',
      severity: 'info',
      titleHe: `רמת אבזור בטיחותי בינונית (${safetyTier}/8)`,
      titleEn: `Moderate Safety Equipment Tier (${safetyTier}/8)`,
      detailHe: 'עשויה להקנות הנחה חלקית בחלק מחברות הביטוח.',
      detailEn: 'May qualify for partial safety discounts with participating insurers.',
    });
  } else if (safetyTier !== null) {
    safetyDiscountTier = 'basic';
    factors.push({
      id: 'safety-basic',
      severity: 'warning',
      titleHe: `רמת אבזור בטיחותי בסיסית (${safetyTier}/8)`,
      titleEn: `Basic Safety Equipment Tier (${safetyTier}/8)`,
      detailHe: 'פחות מערכות בטיחות מקוריות — בדקו האם הותקנה מערכת בדיעבד (כגון מובילאיי).',
      detailEn: 'Fewer factory ADAS features — verify if an aftermarket warning system is installed.',
    });
  }

  if (safetyRetrofit) {
    factors.push({
      id: 'safety-retrofit',
      severity: 'positive',
      titleHe: 'זכאות / רישום מערכת בטיחות שהותקנה בדיעבד',
      titleEn: 'Aftermarket Safety System Retrofit Registered',
      detailHe: 'עשוי לזכות בהוזלת תעריף ביטוח חובה ואגרת רישוי (אם עדיין רלוונטי לשנת הדגם).',
      detailEn: 'May reduce mandatory insurance tariff depending on insurer policy.',
    });
  }

  if (recalls.length > 0) {
    factors.push({
      id: 'open-recalls',
      severity: 'danger',
      titleHe: `${recalls.length} קריאות שירות (ריקול) פתוחות`,
      titleEn: `${recalls.length} Open Safety Recall(s)`,
      detailHe: 'לפי הנחיות משרד התחבורה, לא ניתן לחדש את רישיון הרכב כל עוד קיים ריקול פתוח.',
      detailEn: 'Per Ministry of Transport rules, vehicle license renewal is blocked until open recalls are resolved.',
    });
  }

  if (testStatus.state === 'expired') {
    factors.push({
      id: 'test-expired',
      severity: 'danger',
      titleHe: 'תוקף רישיון הרכב (טסט) פג',
      titleEn: 'Vehicle Inspection (Test) Expired',
      detailHe: 'אסור לנהוג ברכב ללא רישיון בתוקף, וביטוח חובה/מקיף עלולים להיפגע במקרה תביעה.',
      detailEn: 'Driving without a valid test is prohibited and can jeopardize insurance coverage.',
    });
  } else if (testStatus.state === 'expiring_soon') {
    factors.push({
      id: 'test-soon',
      severity: 'warning',
      titleHe: `הטסט עומד לפוג בעוד ${testStatus.daysRemaining} ימים`,
      titleEn: `Inspection Due in ${testStatus.daysRemaining} Days`,
      detailHe: 'ניתן לשלם את האגרה ולבצע טסט עד 60 יום לפני פקיעת התוקף.',
      detailEn: 'Renewal fee can be paid up to 60 days prior to expiration.',
    });
  }

  if (ownership.hadRental) {
    factors.push({
      id: 'prior-rental',
      severity: 'warning',
      titleHe: 'עבר של השכרה',
      titleEn: 'Prior Rental Ownership',
      detailHe: 'בעלות השכרה עשויה להשפיע על שווי השוק במחירון ועל תנאי כיסוי מקיף/טוטאל לוס.',
      detailEn: 'Previous rental status can affect market valuation and total-loss payouts.',
    });
  } else if (ownership.hadLeasing) {
    factors.push({
      id: 'prior-leasing',
      severity: 'warning',
      titleHe: 'עבר של ליסינג / החכר',
      titleEn: 'Prior Leasing Ownership',
      detailHe: 'בדקו את השפעת המקוריות על שווי המחירון בעת קביעת סכום הביטוח המקיף.',
      detailEn: 'Check valuation adjustments for leasing history when pricing comprehensive coverage.',
    });
  }

  if (ownership.currentlyDealer) {
    factors.push({
      id: 'dealer-owned',
      severity: 'info',
      titleHe: 'הרכב רשום כעת על סוחר רכב (תו סחר)',
      titleEn: 'Currently Registered to a Car Dealer',
      detailHe: 'העברות לסוחר אינן נספרות כ״יד״ נוספת ברישיון בישראל.',
      detailEn: 'Dealer transfers do not add a private owner hand in Israel.',
    });
  }

  if (registrySource === 'personalImport') {
    factors.push({
      id: 'personal-import',
      severity: 'warning',
      titleHe: 'יבוא אישי',
      titleEn: 'Personal Import Vehicle',
      detailHe: 'פרמיות מקיף ועלות חלפים עשויות להיות גבוהות יותר — השוו מספר מבטחים.',
      detailEn: 'Comprehensive premiums and spare-parts costs can be higher; compare multiple quotes.',
    });
  }

  if (mileage.classification === 'high' && mileage.avgKmPerYear) {
    factors.push({
      id: 'high-mileage',
      severity: 'warning',
      titleHe: `נסועה שנתית גבוהה מהממוצע (${mileage.avgKmPerYear.toLocaleString('en-US')} ק״מ/שנה)`,
      titleEn: `Above-Average Annual Mileage (${mileage.avgKmPerYear.toLocaleString('en-US')} km/yr)`,
      detailHe: 'הממוצע בישראל הוא כ-16,000 ק״מ בשנה. משפיע על שווי השוק ובלאי.',
      detailEn: 'Israeli average is ~16,000 km/yr; higher mileage affects resale value and wear.',
    });
  } else if (mileage.classification === 'low' && mileage.avgKmPerYear) {
    factors.push({
      id: 'low-mileage',
      severity: 'positive',
      titleHe: `נסועה שנתית נמוכה (${mileage.avgKmPerYear.toLocaleString('en-US')} ק״מ/שנה)`,
      titleEn: `Low Annual Mileage (${mileage.avgKmPerYear.toLocaleString('en-US')} km/yr)`,
      detailHe: 'ייתכן ותהיו זכאים למסלולי ביטוח מקיף מוזלים לפי קילומטראז׳.',
      detailEn: 'May qualify for pay-per-kilometer comprehensive insurance plans.',
    });
  }

  if (mileage.hasLpgConversion) {
    factors.push({
      id: 'lpg',
      severity: 'info',
      titleHe: 'מערכת גפ״מ (גז) מותקנת ברכב',
      titleEn: 'LPG Gas Conversion Recorded',
      detailHe: 'יש לוודא הצהרה על מערכת הגפ״מ בפוליסת הביטוח.',
      detailEn: 'Ensure the LPG system is explicitly disclosed on your insurance policy.',
    });
  }

  if (mileage.hasColorChange || mileage.hasTireSizeChange) {
    factors.push({
      id: 'struct-change',
      severity: 'info',
      titleHe: 'שינוי מבנה רשום (צבע / צמיג)',
      titleEn: 'Recorded Structural Change (Color / Tire)',
      detailHe: 'שינויים מאושרים רשומים במשרד התחבורה; ודאו התאמה לרישיון הרכב.',
      detailEn: 'Modifications are logged with MoT; confirm they match the physical vehicle license.',
    });
  }

  if (licenseFee.isElectric) {
    factors.push({
      id: 'ev-note',
      severity: 'info',
      titleHe: 'רכב חשמלי — כיסוי סוללה ועמדת טעינה',
      titleEn: 'Electric Vehicle — Battery & Charger Cover',
      detailHe: 'ודאו כי פוליסת המקיף כוללת סוללת מתח גבוה וגרירה מתאימה. מאז 2025 אין הנחה באגרת הרישוי.',
      detailEn: 'Verify comprehensive cover includes high-voltage battery & flatbed towing. No EV license fee discount applies since 2025.',
    });
  }

  let valueTier: InsuranceProfile['valueTier'] = 'unknown';
  const pg = licenseFee.priceGroup;
  if (pg === 1 || pg === 2 || (importerMsrp && importerMsrp <= 141000)) valueTier = 'economy';
  else if (pg === 3 || pg === 4 || (importerMsrp && importerMsrp <= 188000)) valueTier = 'midrange';
  else if (pg === 5 || pg === 6 || (importerMsrp && importerMsrp <= 347000)) valueTier = 'premium';
  else if (pg === 7 || (importerMsrp && importerMsrp > 347000)) valueTier = 'luxury';

  const currentYear = 2026;
  const age = vehicle.shnat_yitzur ? currentYear - vehicle.shnat_yitzur : null;
  let coverageHintHe = 'מומלץ להשוות הצעות נפרדות לביטוח חובה (מחשבון רשות שוק ההון) ולביטוח מקיף או צד ג׳.';
  let coverageHintEn = 'Compare separate quotes for mandatory (CMA calculator) and comprehensive or third-party insurance.';

  if (age !== null && age <= 7) {
    coverageHintHe = 'לרכב צעיר יחסית (עד 7 שנים) מקובל לבחור ביטוח חובה + מקיף כולל שבר שמשות, רכב חלופי ובחירת מוסך.';
    coverageHintEn = 'For newer vehicles (≤7 yrs), drivers typically choose Mandatory + Comprehensive (glass, replacement car, garage choice).';
  } else if (age !== null && age >= 12) {
    coverageHintHe = 'לרכב ותיק (12+ שנים) כדאי להשוות בין עלות מקיף לשווי השוק שלו — לעיתים חובה + צד ג׳ משתלם יותר.';
    coverageHintEn = 'For older vehicles (12+ yrs), weigh comprehensive premium against market value — Mandatory + Third-Party may be more cost-effective.';
  }

  return {
    safetyDiscountTier,
    valueTier,
    coverageHintHe,
    coverageHintEn,
    factors,
  };
}
