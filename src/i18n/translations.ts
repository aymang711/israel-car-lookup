import type { RegistrySource } from '../api/types';

export type Lang = 'he' | 'en';

export interface Translations {
  appName: string;
  appSubtitle: string;
  skipToContent: string;
  langToggle: string;
  themeLight: string;
  themeDark: string;
  compare: string;
  compareOpen: string;
  compareTitle: string;
  compareEmpty: string;
  compareRemove: string;
  compareClear: string;
  heroTitle: string;
  heroDesc: string;
  plateLabel: string;
  plateHint: string;
  platePlaceholder: string;
  plateError: string;
  searchBtn: string;
  searching: string;
  quickTryLabel: string;
  recentLabel: string;
  clearRecent: string;
  sampleOctavia: string;
  sampleEv: string;
  sampleMoto: string;
  sampleRecall: string;
  loadingTitle: string;
  loadingDesc: string;
  notFoundTitle: string;
  notFoundDesc: string;
  errorTitle: string;
  errorDesc: string;
  tryAgain: string;
  copyPlate: string;
  copyVin: string;
  copyShareLink: string;
  copied: string;
  copyFailed: string;
  pinCompare: string;
  pinned: string;
  printReport: string;
  shareLink: string;
  statusActive: string;
  statusInactive: string;
  statusScrapped: string;
  keySignalsTitle: string;
  signalTest: string;
  signalRecalls: string;
  signalHands: string;
  signalOdometer: string;
  signalDisabled: string;
  signalStructural: string;
  testValid: string;
  testExpiring: string;
  testExpired: string;
  testUnknown: string;
  daysLeft: string;
  daysAgo: string;
  openRecallsCount: string;
  noOpenRecalls: string;
  handCountValue: string;
  noData: string;
  yes: string;
  no: string;
  sectionsSpecs: string;
  sectionsSafety: string;
  sectionsHistory: string;
  sectionsRecalls: string;
  sectionsInsurance: string;
  sectionsVin: string;
  sectionsSources: string;
  specMakeModel: string;
  specTrim: string;
  specYear: string;
  specFirstOnRoad: string;
  specColor: string;
  specFuel: string;
  specDriveTech: string;
  specBodyType: string;
  specDoorsSeats: string;
  specEngine: string;
  specEngineCode: string;
  specHorsepower: string;
  specTransmission: string;
  specDrivetrain: string;
  specWeight: string;
  specHeight: string;
  specEmissionStd: string;
  specCatalyst: string;
  specTowingBraked: string;
  specTowingUnbraked: string;
  specTowHitch: string;
  specFrontTire: string;
  specRearTire: string;
  specCo2: string;
  specPollutionGroup: string;
  specGreenIndex: string;
  specFleetTitle: string;
  specFleetYearActive: string;
  specFleetYearInactive: string;
  specFleetAllActive: string;
  specOrigin: string;
  safetyTierLabel: string;
  safetyScoreLabel: string;
  safetyAirbags: string;
  safetyRetrofitTitle: string;
  safetyRetrofitYes: string;
  safetyRetrofitNo: string;
  safetyAdasToggle: string;
  safetyAdasActive: string;
  safetyAdasMissing: string;
  historyOdoTitle: string;
  historyLastKm: string;
  historyAnnualAvg: string;
  historyBenchmarkNote: string;
  historyLow: string;
  historyNormal: string;
  historyHigh: string;
  historyStructTitle: string;
  historyLpg: string;
  historyColorChange: string;
  historyTireChange: string;
  historyOriginality: string;
  historyFirstReg: string;
  historyEngineNum: string;
  historyNoMileage: string;
  historyNoMileageNote: string;
  historyOwnershipTitle: string;
  historyHandsSummary: string;
  historyDealerExcludedNote: string;
  historyNoOwnership: string;
  dealerBadge: string;
  handBadge: string;
  recallsCleanTitle: string;
  recallsCleanDesc: string;
  recallsOpenTitle: string;
  recallId: string;
  recallOpened: string;
  recallRepair: string;
  recallImporter: string;
  recallWebsite: string;
  feeCardTitle: string;
  feeEffectiveNote: string;
  feePriceGroup: string;
  feePriceGroupEstimated: string;
  feeAgeBand: string;
  feeBase: string;
  feeRadio: string;
  feeTotalAnnual: string;
  feeTestStation: string;
  feeTestExempt: string;
  feeBrakeCert: string;
  feeSemiAnnual: string;
  feeDisabledDiscount: string;
  feeEvNote: string;
  feeMotorcycleNote: string;
  feeHeavyNote: string;
  feeMsrpLabel: string;
  feeImporterLabel: string;
  feeGroupBracket: string;
  insuranceCardTitle: string;
  insuranceSafetyTier: string;
  insuranceValueTier: string;
  insuranceCoverageTitle: string;
  insuranceTypesTitle: string;
  insuranceHova: string;
  insuranceHovaDesc: string;
  insuranceMakif: string;
  insuranceMakifDesc: string;
  insuranceTzadG: string;
  insuranceTzadGDesc: string;
  discountHigh: string;
  discountMedium: string;
  discountBasic: string;
  discountUnknown: string;
  tierEconomy: string;
  tierMidrange: string;
  tierPremium: string;
  tierLuxury: string;
  tierUnknown: string;
  hubTitle: string;
  hubTransparency: string;
  hubCopyAndOpen: string;
  vinTitle: string;
  vinWmi: string;
  vinVds: string;
  vinVis: string;
  vinRegion: string;
  vinCountry: string;
  vinManufacturer: string;
  vinYear: string;
  vinCheckDigit: string;
  vinCheckValid: string;
  vinCheckInvalid: string;
  vinCheckNA: string;
  vinNhtsaTitle: string;
  vinNhtsaEmpty: string;
  vinMissing: string;
  sourcesToggle: string;
  sourcesDisclaimer: string;
  sourceOk: string;
  sourceEmpty: string;
  sourceError: string;
  sourceSkipped: string;
  expandAll: string;
  collapseAll: string;
  footerNote: string;
  compareMetric: string;
  shareWhatsApp: string;
  shareVerdictWhatsApp: string;
  copyLink: string;
  buyerScoreTitle: string;
  buyerScoreGood: string;
  buyerScoreCaution: string;
  buyerScoreRisk: string;
  buyerScoreRedFlags: string;
  buyerScoreWarnings: string;
  buyerScorePositives: string;
  buyerScoreNotes: string;
  buyerScoreDisclaimer: string;
  buyerScoreCheckHub: string;
  buyerScoreAriaLabel: string;
  seoToolsHeading: string;
  seoToolsSub: string;
  seoFaqHeading: string;
  seoAllToolsBack: string;
  seoTrySample: string;
  footerLinksLabel: string;
  registryLabels: Record<RegistrySource, string>;
  featureLabels: {
    abs: string;
    esp: string;
    ac: string;
    powerSteering: string;
    sunroof: string;
    alloyWheels: string;
    laneAssist: string;
    activeLaneKeep: string;
    forwardCollision: string;
    blindSpot: string;
    sideCollisionAvoid: string;
    adaptiveCruise: string;
    pedestrianDetect: string;
    cyclistDetect: string;
    aebVru: string;
    brakeAssist: string;
    reverseCamera: string;
    reverseAutoBrake: string;
    tpms: string;
    seatbeltReminders: string;
    autoHeadlights: string;
    autoHighBeam: string;
    trafficSigns: string;
    isaSpeed: string;
  };
}

const HE: Translations = {
  appName: 'לוחית',
  appSubtitle: 'מידע ממשלתי מלא לרכב',
  skipToContent: 'דלג לתוכן הראשי',
  langToggle: 'EN',
  themeLight: 'מצב בהיר',
  themeDark: 'מצב כהה',
  compare: 'השוואה',
  compareOpen: 'פתח השוואה',
  compareTitle: 'השוואת רכבים זה לצד זה',
  compareEmpty: 'נעצו עד 2 רכבים להשוואה מהירה.',
  compareRemove: 'הסר מההשוואה',
  compareClear: 'נקה הכל',
  heroTitle: 'בדקו כל רכב בישראל לפי מספר רישוי',
  heroDesc: 'מפרט טכני ו-WLTP, בטיחות ADAS, קילומטראז׳, היסטוריית בעלויות, ריקולים פתוחים, אגרת רישוי 2026, פענוח VIN ותמונת ביטוח — ישירות ממאגרי data.gov.il.',
  plateLabel: 'מספר רישוי (5 עד 8 ספרות)',
  plateHint: 'הזינו ספרות בלבד — המקפים יתווספו אוטומטית (לדוגמה: 36181801)',
  platePlaceholder: '361-81-801',
  plateError: 'יש להזין מספר רישוי תקין באורך 5 עד 8 ספרות.',
  searchBtn: 'בדוק רכב',
  searching: 'בודק במאגרים...',
  quickTryLabel: 'נסו עכשיו דוגמאות מאומתות:',
  recentLabel: 'חיפושים אחרונים:',
  clearRecent: 'נקה היסטוריה',
  sampleOctavia: 'אוקטביה RS 2017 (מלא)',
  sampleEv: 'ב.מ.וו iX3 חשמלי 2024',
  sampleMoto: 'אופנוע ימאהה 2023',
  sampleRecall: 'טויוטה עם ריקול פתוח',
  loadingTitle: 'שולף נתונים מ-19 מאגרי משרד התחבורה ו-NHTSA...',
  loadingDesc: 'הבדיקה כוללת מאגרי רישוי, מפרט WLTP, מחירון יבואן, קילומטראז׳, בעלויות, ריקולים ותג נכה.',
  notFoundTitle: 'לא נמצא רכב עם מספר הרישוי הזה',
  notFoundDesc: 'המספר נבדק בכל 8 מאגרי הרישוי הפתוחים (פרטי, כבד, ציבורי, דו-גלגלי, יבוא אישי, לא פעיל וביטול סופי). ודאו שאין טעות בספרות.',
  errorTitle: 'שגיאה בתקשורת עם מאגרי data.gov.il',
  errorDesc: 'ייתכן שעומס זמני במערכת הממשלתית מנע את הבדיקה. נסו שוב בעוד רגע.',
  tryAgain: 'נסה שוב',
  copyPlate: 'העתק מספר רישוי',
  copyVin: 'העתק מספר שלדה',
  copyShareLink: 'העתק קישור לשיתוף',
  copied: 'הועתק',
  copyFailed: 'ההעתקה נכשלה',
  pinCompare: 'נעץ להשוואה',
  pinned: 'נעוץ להשוואה',
  printReport: 'הדפס דוח',
  shareLink: 'שתף',
  statusActive: 'פעיל בכביש',
  statusInactive: 'לא פעיל',
  statusScrapped: 'ירד מהכביש (ביטול סופי)',
  keySignalsTitle: 'מדדים מרכזיים',
  signalTest: 'תוקף טסט',
  signalRecalls: 'ריקולים פתוחים',
  signalHands: 'ידיים (בעלויות)',
  signalOdometer: 'קילומטראז׳ אחרון',
  signalDisabled: 'תג נכה',
  signalStructural: 'שינוי מבנה',
  testValid: 'בתוקף',
  testExpiring: 'עומד לפוג',
  testExpired: 'פג תוקף',
  testUnknown: 'אין מידע',
  daysLeft: 'עוד {n} ימים',
  daysAgo: 'פג לפני {n} ימים',
  openRecallsCount: '{n} פתוחים',
  noOpenRecalls: 'אין ריקול פתוח',
  handCountValue: 'יד {n}',
  noData: 'לא זמין',
  yes: 'כן',
  no: 'לא',
  sectionsSpecs: 'מפרט טכני, צמיגים וזיהום',
  sectionsSafety: 'בטיחות ומערכות סיוע (ADAS)',
  sectionsHistory: 'קילומטראז׳, שינויים והיסטוריית בעלויות',
  sectionsRecalls: 'קריאות שירות (ריקול)',
  sectionsInsurance: 'אגרת רישוי 2026, ביטוח ובדיקות רשמיות',
  sectionsVin: 'פענוח מספר שלדה (VIN)',
  sectionsSources: 'מקורות מידע וסטטוס שליפה',
  specMakeModel: 'יצרן ודגם',
  specTrim: 'רמת גימור',
  specYear: 'שנת ייצור',
  specFirstOnRoad: 'מועד עלייה לכביש',
  specColor: 'צבע',
  specFuel: 'סוג דלק / הנעה',
  specDriveTech: 'טכנולוגיית הנעה',
  specBodyType: 'מרכב',
  specDoorsSeats: 'דלתות / מושבים',
  specEngine: 'נפח מנוע',
  specEngineCode: 'דגם מנוע',
  specHorsepower: 'הספק',
  specTransmission: 'תיבת הילוכים',
  specDrivetrain: 'הנעה',
  specWeight: 'משקל כולל',
  specHeight: 'גובה',
  specEmissionStd: 'תקינת זיהום',
  specCatalyst: 'ממיר קטליטי',
  specTowingBraked: 'כושר גרירה (עם בלמים)',
  specTowingUnbraked: 'כושר גרירה (ללא בלמים)',
  specTowHitch: 'וו גרירה',
  specFrontTire: 'צמיג קדמי',
  specRearTire: 'צמיג אחורי',
  specCo2: 'פליטת CO₂ (WLTP)',
  specPollutionGroup: 'קבוצת זיהום',
  specGreenIndex: 'מדד ירוק',
  specFleetTitle: 'פופולריות הדגם בישראל',
  specFleetYearActive: 'פעילים משנת ייצור זו',
  specFleetYearInactive: 'לא פעילים משנה זו',
  specFleetAllActive: 'סה״כ פעילים בכל השנים',
  specOrigin: 'ארץ ייצור',
  safetyTierLabel: 'רמת אבזור בטיחותי',
  safetyScoreLabel: 'ניקוד בטיחות',
  safetyAirbags: 'כריות אוויר',
  safetyRetrofitTitle: 'מערכת בטיחות שהותקנה בדיעבד',
  safetyRetrofitYes: 'רשום במאגר הזכאות / התקנה בדיעבד',
  safetyRetrofitNo: 'לא נמצא רישום התקנה בדיעבד',
  safetyAdasToggle: 'פירוט מערכות בטיחות ו-ADAS',
  safetyAdasActive: 'מותקן',
  safetyAdasMissing: 'לא דווח',
  historyOdoTitle: 'מד אוץ (קילומטראז׳) בטסט האחרון',
  historyLastKm: 'ק״מ אחרון מדווח',
  historyAnnualAvg: 'ממוצע שנתי מוערך',
  historyBenchmarkNote: 'ממוצע בישראל: ~16,000 ק״מ בשנה',
  historyLow: 'נסועה נמוכה',
  historyNormal: 'נסועה סבירה',
  historyHigh: 'נסועה גבוהה',
  historyStructTitle: 'שינויים ומאפיינים היסטוריים',
  historyLpg: 'הסבה לגפ״מ (גז)',
  historyColorChange: 'שינוי צבע',
  historyTireChange: 'שינוי מידת צמיג',
  historyOriginality: 'מקוריות רשומה',
  historyFirstReg: 'תאריך רישום ראשון',
  historyEngineNum: 'מספר מנוע',
  historyNoMileage: 'אין נתוני קילומטראז׳ במאגר הפתוח לרכב זה.',
  historyNoMileageNote: 'מאגר היסטוריית הק״מ של משרד התחבורה מכסה בעיקר רכבים פרטיים משנת 2017 ואילך.',
  historyOwnershipTitle: 'ציר זמן בעלויות',
  historyHandsSummary: '{hands} ידיים רשומות · {dealers} העברות סוחר',
  historyDealerExcludedNote: 'העברות לסוחר רכב (תו סחר) אינן נספרות כ״יד״ נוספת בישראל.',
  historyNoOwnership: 'אין היסטוריית בעלויות מפורטת במאגר הפתוח לרכב זה.',
  dealerBadge: 'סוחר (ללא ספירת יד)',
  handBadge: 'יד {n}',
  recallsCleanTitle: 'לא נמצאו קריאות שירות (ריקול) פתוחות',
  recallsCleanDesc: 'הרכב נבדק במאגר הרשמי של משרד התחבורה לכלי רכב שלא ביצעו ריקול.',
  recallsOpenTitle: 'נמצאו קריאות שירות בטיחותיות פתוחות!',
  recallId: 'מספר ריקול',
  recallOpened: 'תאריך פתיחה',
  recallRepair: 'אופן התיקון',
  recallImporter: 'יבואן מטפל',
  recallWebsite: 'אתר היבואן',
  feeCardTitle: 'אגרת רישוי שנתית 2026',
  feeEffectiveNote: 'לפי לוח משרד התחבורה התקף מ-1.4.2026 עד 31.3.2027',
  feePriceGroup: 'קבוצת רישוי (מחיר)',
  feePriceGroupEstimated: 'קבוצה {g} (מוערך לפי מחירון יבואן)',
  feeAgeBand: 'מדרגת גיל רכב',
  feeBase: 'אגרת רישוי בסיסית',
  feeRadio: 'אגרת תאגיד השידור',
  feeTotalAnnual: 'סה״כ אגרה שנתית לתשלום',
  feeTestStation: 'עלות טסט במכון (בנפרד)',
  feeTestExempt: 'רכב זה עשוי להיות פטור מטסט מעשי בשנים הראשונות (אגרת רישוי נדרשת).',
  feeBrakeCert: 'רכב בן 15+ שנים: נדרש אישור תקינות בלמים ממוסך מורשה לפני הטסט.',
  feeSemiAnnual: 'רכב בן 20+ שנים (מיושן): נדרש חידוש רישיון וטסט כל חצי שנה.',
  feeDisabledDiscount: 'תג נכה רשום — עשוי להיות זכאי לאגרת רישוי מופחתת (~₪{fee}) בכפוף לתנאי משרד התחבורה.',
  feeEvNote: 'מאז 2025 אין הנחה באגרת הרישוי לרכב חשמלי פרטי; עלות הטסט במכון מופחתת.',
  feeMotorcycleNote: 'אגרה לרכב דו-גלגלי מחושבת לפי נפח מנוע / הנעה חשמלית (ללא אגרת רדיו).',
  feeHeavyNote: 'אגרת רכב כבד מעל 3.5 טון תלויה במשקל הכולל המדויק ובסוג הדלק.',
  feeMsrpLabel: 'מחירון יבואן כחדש',
  feeImporterLabel: 'יבואן רשמי',
  feeGroupBracket: 'קבוצה {g}',
  insuranceCardTitle: 'פרופיל סיכון והנחות ביטוח',
  insuranceSafetyTier: 'פוטנציאל הנחת בטיחות',
  insuranceValueTier: 'קבוצת שווי (למקיף)',
  insuranceCoverageTitle: 'המלצה כללית לבחירת כיסוי',
  insuranceTypesTitle: 'סוגי ביטוח רכב בישראל',
  insuranceHova: 'ביטוח חובה',
  insuranceHovaDesc: 'חובה על פי חוק. מכסה נזקי גוף בלבד. תעריפים מפוקחים במחשבון רשות שוק ההון.',
  insuranceMakif: 'ביטוח מקיף',
  insuranceMakifDesc: 'מכסה גניבה, שריפה, תאונה לרכב שלך ונזקי רכוש לצד שלישי.',
  insuranceTzadG: 'ביטוח צד ג׳',
  insuranceTzadGDesc: 'חלופה זולה יותר המכסה נזק לרכוש של אחרים בלבד.',
  discountHigh: 'גבוה',
  discountMedium: 'בינוני',
  discountBasic: 'בסיסי',
  discountUnknown: 'לא ידוע',
  tierEconomy: 'חסכוני (1–2)',
  tierMidrange: 'ביניים (3–4)',
  tierPremium: 'בכיר (5–6)',
  tierLuxury: 'יוקרה (7)',
  tierUnknown: 'לא ידוע',
  hubTitle: 'מרכז בדיקות רשמיות (ביטוח, גניבה ושעבודים)',
  hubTransparency: 'הבהרת פרטיות: בישראל אין API ציבורי הפתוח לפי מספר רכב בלבד לפוליסות ביטוח אישיות, תביעות, רכב גנוב או שעבודים. כל קישור למטה מעתיק אוטומטית את מספר הרישוי ופותח את המערכת הרשמית.',
  hubCopyAndOpen: 'העתק לוחית ופתח',
  vinTitle: 'פענוח מספר שלדה (VIN)',
  vinWmi: 'WMI (יצרן/ארץ)',
  vinVds: 'VDS (מאפייני דגם)',
  vinVis: 'VIS (שנה ומספר סידורי)',
  vinRegion: 'אזור ייצור',
  vinCountry: 'ארץ ייצור (ISO)',
  vinManufacturer: 'יצרן (ISO)',
  vinYear: 'שנת דגם (תו 10)',
  vinCheckDigit: 'ספרת ביקורת (תו 9)',
  vinCheckValid: 'תקינה',
  vinCheckInvalid: 'לא תואמת',
  vinCheckNA: 'אופציונלית מחוץ לצפון אמריקה',
  vinNhtsaTitle: 'מידע משלים מ-NHTSA vPIC',
  vinNhtsaEmpty: 'מאגר NHTSA האמריקאי אינו מכיל פירוט מורחב עבור שלדה זו (נפוץ ברכבים אירופאיים/אסייתיים). הפענוח המקומי לפי תקן ISO מוצג למעלה.',
  vinMissing: 'לא דווח מספר שלדה מלא לרכב זה.',
  sourcesToggle: 'שקיפות נתונים — סטטוס כל המאגרים שנבדקו',
  sourcesDisclaimer: 'הנתונים נשלפים ישירות מ-data.gov.il (משרד התחבורה) ומ-NHTSA vPIC ומוצגים כמות שהם לצורכי מידע בלבד. אין לראות באפליקציה תחליף לבדיקת מכון, בדיקת שעבודים או רישיון רכב רשמי.',
  sourceOk: 'נמצאו נתונים',
  sourceEmpty: 'אין רשומה',
  sourceError: 'שגיאה זמנית',
  sourceSkipped: 'דולג',
  expandAll: 'הרחב הכל',
  collapseAll: 'כווץ הכל',
  footerNote: 'לוחית — אפליקציית קוד פתוח המבוססת על המאגרים הפתוחים של ממשלת ישראל (data.gov.il).',
  compareMetric: 'מדד',
  shareWhatsApp: 'שתף בוואטסאפ',
  shareVerdictWhatsApp: 'שלח סיכום בוואטסאפ',
  copyLink: 'העתק קישור',
  buyerScoreTitle: 'ציון ביטחון לקונה (ניתוח אוטומטי)',
  buyerScoreGood: 'נתונים נקיים',
  buyerScoreCaution: 'דורש בדיקה',
  buyerScoreRisk: 'סיכון גבוה',
  buyerScoreRedFlags: 'דגלים אדומים',
  buyerScoreWarnings: 'נקודות לבדיקה',
  buyerScorePositives: 'נקודות חיוביות',
  buyerScoreNotes: 'הערות נוספות',
  buyerScoreDisclaimer:
    'הציון מבוסס על מאגרי data.gov.il בלבד ואינו כולל עבר ביטוחי, שעבודים או מצב מכני — מומלץ להשלים בדיקה ב-INFOCAR וברשם המשכונות.',
  buyerScoreCheckHub: 'לבדיקות ביטוח ושעבודים',
  buyerScoreAriaLabel: 'ציון ביטחון לקונה מתוך 100',
  seoToolsHeading: 'כל בדיקות הרכב בחינם במקום אחד',
  seoToolsSub: 'בחרו בדיקה ממוקדת או הזינו מספר רישוי למעלה לקבלת דוח מלא מ-19 מאגרי משרד התחבורה.',
  seoFaqHeading: 'שאלות נפוצות על בדיקת רכב לפי מספר רישוי',
  seoAllToolsBack: 'חזרה לבדיקה המלאה',
  seoTrySample: 'נסו דוגמה מאומתת:',
  footerLinksLabel: 'קישורים מהירים לבדיקות רכב',
  registryLabels: {
    activePrivate: 'פרטי / מסחרי פעיל',
    heavyTruck: 'רכב כבד / מעל 3.5 טון',
    publicVehicles: 'רכב ציבורי (אוטובוס / מונית)',
    twoWheelers: 'דו-גלגלי פעיל',
    personalImport: 'יבוא אישי',
    inactiveWithModel: 'לא פעיל (עם קוד דגם)',
    inactiveWithoutModel: 'לא פעיל (ללא קוד דגם)',
    finalCancel: 'ירד מהכביש (ביטול סופי)',
  },
  featureLabels: {
    abs: 'מניעת נעילת גלגלים (ABS)',
    esp: 'בקרת יציבות (ESC/ESP)',
    ac: 'מיזוג אוויר',
    powerSteering: 'הגה כוח',
    sunroof: 'חלון בגג',
    alloyWheels: 'גלגלי סגסוגת קלה',
    laneAssist: 'התרעת סטייה מנתיב',
    activeLaneKeep: 'תיקון אקטיבי לסטייה מנתיב',
    forwardCollision: 'ניטור מרחק מלפנים (FCW)',
    blindSpot: 'זיהוי שטח מת',
    sideCollisionAvoid: 'מניעת התנגשות צד בשטח מת',
    adaptiveCruise: 'בקרת שיוט אדפטיבית (ACC)',
    pedestrianDetect: 'זיהוי הולכי רגל',
    cyclistDetect: 'זיהוי דו-גלגלי / אופניים',
    aebVru: 'בלימת חירום לפני הולכי רגל/רוכבים',
    brakeAssist: 'מערכת עזר לבלימה (BAS)',
    reverseCamera: 'מצלמת רוורס',
    reverseAutoBrake: 'בלימה אוטומטית בנסיעה לאחור',
    tpms: 'חיישני לחץ אוויר בצמיגים (TPMS)',
    seatbeltReminders: 'חיישני חגורות בטיחות',
    autoHeadlights: 'תאורה אוטומטית בנסיעה',
    autoHighBeam: 'שליטה אוטומטית באורות גבוהים',
    trafficSigns: 'זיהוי תמרורי תנועה',
    isaSpeed: 'בקרת מהירות חכמה (ISA)',
  },
};

const EN: Translations = {
  appName: 'Luchit',
  appSubtitle: 'Israeli Vehicle Intelligence',
  skipToContent: 'Skip to main content',
  langToggle: 'עברית',
  themeLight: 'Light mode',
  themeDark: 'Dark mode',
  compare: 'Compare',
  compareOpen: 'Open Comparison',
  compareTitle: 'Side-by-Side Vehicle Comparison',
  compareEmpty: 'Pin up to 2 vehicles to compare them side by side.',
  compareRemove: 'Remove from comparison',
  compareClear: 'Clear all',
  heroTitle: 'Look up any Israeli vehicle by license plate',
  heroDesc: 'WLTP technical specs, ADAS safety systems, odometer & ownership timeline, open recalls, 2026 annual license fee, VIN decoder, and insurance intelligence — straight from data.gov.il.',
  plateLabel: 'License plate number (5 to 8 digits)',
  plateHint: 'Enter digits only — hyphens are formatted automatically (e.g., 36181801)',
  platePlaceholder: '361-81-801',
  plateError: 'Please enter a valid 5 to 8 digit Israeli license plate.',
  searchBtn: 'Check Vehicle',
  searching: 'Searching registries...',
  quickTryLabel: 'Try verified live plates:',
  recentLabel: 'Recent searches:',
  clearRecent: 'Clear history',
  sampleOctavia: '2017 Octavia RS (Full)',
  sampleEv: '2024 BMW iX3 (EV)',
  sampleMoto: '2023 Yamaha Motorcycle',
  sampleRecall: 'Toyota (Open Recall)',
  loadingTitle: 'Querying 19 Ministry of Transport & NHTSA datasets...',
  loadingDesc: 'Checking vehicle registries, WLTP specs, importer MSRP, mileage, ownership, recalls, and permits.',
  notFoundTitle: 'No vehicle found for this license plate',
  notFoundDesc: 'Searched across all 8 open Israeli registries (private, heavy, public, motorcycle, personal import, inactive, and scrapped). Double-check the digits.',
  errorTitle: 'Could not reach data.gov.il',
  errorDesc: 'The government open data API may be temporarily busy. Please try again shortly.',
  tryAgain: 'Try again',
  copyPlate: 'Copy license plate',
  copyVin: 'Copy VIN',
  copyShareLink: 'Copy share link',
  copied: 'Copied',
  copyFailed: 'Copy failed',
  pinCompare: 'Pin to compare',
  pinned: 'Pinned',
  printReport: 'Print report',
  shareLink: 'Share',
  statusActive: 'Active on Road',
  statusInactive: 'Inactive',
  statusScrapped: 'Scrapped (Final Cancel)',
  keySignalsTitle: 'Key Signals',
  signalTest: 'Test Validity',
  signalRecalls: 'Open Recalls',
  signalHands: 'Ownership Hands',
  signalOdometer: 'Last Odometer',
  signalDisabled: 'Disabled Permit',
  signalStructural: 'Structural Change',
  testValid: 'Valid',
  testExpiring: 'Expiring Soon',
  testExpired: 'Expired',
  testUnknown: 'Unknown',
  daysLeft: 'in {n} days',
  daysAgo: '{n} days ago',
  openRecallsCount: '{n} open',
  noOpenRecalls: 'Clear',
  handCountValue: 'Hand {n}',
  noData: 'Unavailable',
  yes: 'Yes',
  no: 'No',
  sectionsSpecs: 'Technical Specs, Tires & Emissions',
  sectionsSafety: 'Safety & ADAS Features',
  sectionsHistory: 'Mileage, Modifications & Ownership History',
  sectionsRecalls: 'Safety Recalls',
  sectionsInsurance: '2026 License Fee, Insurance & Official Checks',
  sectionsVin: 'VIN / Chassis Decoder',
  sectionsSources: 'Data Sources & Query Status',
  specMakeModel: 'Make & Model',
  specTrim: 'Trim Level',
  specYear: 'Model Year',
  specFirstOnRoad: 'First on Road',
  specColor: 'Color',
  specFuel: 'Fuel / Energy',
  specDriveTech: 'Propulsion Tech',
  specBodyType: 'Body Type',
  specDoorsSeats: 'Doors / Seats',
  specEngine: 'Displacement',
  specEngineCode: 'Engine Code',
  specHorsepower: 'Horsepower',
  specTransmission: 'Transmission',
  specDrivetrain: 'Drivetrain',
  specWeight: 'Gross Weight',
  specHeight: 'Height',
  specEmissionStd: 'Emission Standard',
  specCatalyst: 'Catalytic Converter',
  specTowingBraked: 'Towing (Braked)',
  specTowingUnbraked: 'Towing (Unbraked)',
  specTowHitch: 'Tow Hitch',
  specFrontTire: 'Front Tire',
  specRearTire: 'Rear Tire',
  specCo2: 'CO₂ (WLTP)',
  specPollutionGroup: 'Pollution Group',
  specGreenIndex: 'Green Score',
  specFleetTitle: 'Model Fleet Popularity in Israel',
  specFleetYearActive: 'Active (this model year)',
  specFleetYearInactive: 'Inactive (this year)',
  specFleetAllActive: 'Total active (all years)',
  specOrigin: 'Country of Origin',
  safetyTierLabel: 'Safety Equipment Tier',
  safetyScoreLabel: 'Safety Score',
  safetyAirbags: 'Airbags',
  safetyRetrofitTitle: 'Aftermarket Safety System Retrofit',
  safetyRetrofitYes: 'Registered in MoT retrofit dataset',
  safetyRetrofitNo: 'No retrofit record found',
  safetyAdasToggle: 'Full Safety & ADAS Checklist',
  safetyAdasActive: 'Equipped',
  safetyAdasMissing: 'Not reported',
  historyOdoTitle: 'Odometer Reading at Last Test',
  historyLastKm: 'Last reported km',
  historyAnnualAvg: 'Est. annual average',
  historyBenchmarkNote: 'Israel benchmark: ~16,000 km/year',
  historyLow: 'Low usage',
  historyNormal: 'Normal usage',
  historyHigh: 'High usage',
  historyStructTitle: 'Recorded Modifications & Identity',
  historyLpg: 'LPG Gas Conversion',
  historyColorChange: 'Color Change',
  historyTireChange: 'Tire Size Change',
  historyOriginality: 'Originality',
  historyFirstReg: 'First Registration',
  historyEngineNum: 'Engine Number',
  historyNoMileage: 'No odometer data is available in open datasets for this vehicle.',
  historyNoMileageNote: 'The MoT mileage history dataset mainly covers active private cars from 2017 onward.',
  historyOwnershipTitle: 'Ownership Timeline',
  historyHandsSummary: '{hands} counted hands · {dealers} dealer transfers',
  historyDealerExcludedNote: 'Dealer transfers (סוחר) do not count as an additional owner hand in Israel.',
  historyNoOwnership: 'No ownership transfer history available in open datasets for this vehicle.',
  dealerBadge: 'Dealer (not counted)',
  handBadge: 'Hand {n}',
  recallsCleanTitle: 'No open safety recalls found',
  recallsCleanDesc: 'Checked live against the Ministry of Transport outstanding recall compliance registry.',
  recallsOpenTitle: 'Open safety recall(s) detected!',
  recallId: 'Recall ID',
  recallOpened: 'Opened',
  recallRepair: 'Repair Method',
  recallImporter: 'Authorized Importer',
  recallWebsite: 'Importer Website',
  feeCardTitle: '2026 Annual License Fee',
  feeEffectiveNote: 'Official MoT tariff effective April 1, 2026 – March 31, 2027',
  feePriceGroup: 'Price Group',
  feePriceGroupEstimated: 'Group {g} (est. from MSRP)',
  feeAgeBand: 'Vehicle Age Tier',
  feeBase: 'Base license fee',
  feeRadio: 'Broadcasting levy',
  feeTotalAnnual: 'Total annual license fee',
  feeTestStation: 'Test station fee (paid separately)',
  feeTestExempt: 'May be exempt from physical test in initial years (annual fee still required).',
  feeBrakeCert: '15+ years old: certified garage brake inspection required before annual test.',
  feeSemiAnnual: '20+ years old: requires semi-annual license renewal and inspection.',
  feeDisabledDiscount: 'Disabled parking permit registered — may qualify for reduced fee (~₪{fee}) subject to MoT eligibility.',
  feeEvNote: 'Since 2025, private EVs pay the standard price-group license fee; the physical test fee is discounted.',
  feeMotorcycleNote: 'Two-wheeler fees depend on displacement / electric drive (no broadcasting levy).',
  feeHeavyNote: 'Heavy trucks (>3.5t) license fees depend on exact gross weight and fuel type.',
  feeMsrpLabel: 'Original Importer MSRP',
  feeImporterLabel: 'Official Importer',
  feeGroupBracket: 'Group {g}',
  insuranceCardTitle: 'Insurance Risk & Discount Profile',
  insuranceSafetyTier: 'Safety Discount Potential',
  insuranceValueTier: 'Value Tier (Makif)',
  insuranceCoverageTitle: 'Coverage Guidance',
  insuranceTypesTitle: 'Israeli Car Insurance Types',
  insuranceHova: 'Mandatory (Hova)',
  insuranceHovaDesc: 'Required by law; covers bodily injury only. Regulated baseline tariffs on CMA calculator.',
  insuranceMakif: 'Comprehensive (Makif)',
  insuranceMakifDesc: 'Covers theft, fire, own-vehicle collision damage, and third-party property.',
  insuranceTzadG: 'Third-Party (Tzad Gimel)',
  insuranceTzadGDesc: 'Budget alternative covering damage caused to other people’s property only.',
  discountHigh: 'High',
  discountMedium: 'Medium',
  discountBasic: 'Basic',
  discountUnknown: 'Unknown',
  tierEconomy: 'Economy (1–2)',
  tierMidrange: 'Midrange (3–4)',
  tierPremium: 'Premium (5–6)',
  tierLuxury: 'Luxury (7)',
  tierUnknown: 'Unknown',
  hubTitle: 'Official Verification Hub (Insurance, Stolen & Liens)',
  hubTransparency: 'Privacy note: Israel does not expose a public plate-only API for personal insurance policies, claims history, police stolen status, or liens. Each card copies the plate and opens the official portal.',
  hubCopyAndOpen: 'Copy Plate & Open',
  vinTitle: 'VIN / Chassis Decoder',
  vinWmi: 'WMI (Make / Plant)',
  vinVds: 'VDS (Attributes)',
  vinVis: 'VIS (Year / Serial)',
  vinRegion: 'Region',
  vinCountry: 'Country (ISO)',
  vinManufacturer: 'Manufacturer (ISO)',
  vinYear: 'Model Year (pos 10)',
  vinCheckDigit: 'Check Digit (pos 9)',
  vinCheckValid: 'Valid',
  vinCheckInvalid: 'Mismatch',
  vinCheckNA: 'Optional outside N. America',
  vinNhtsaTitle: 'NHTSA vPIC Enrichment',
  vinNhtsaEmpty: 'The US NHTSA vPIC database has no extended data for this non-US VIN. Local ISO 3779/3780 decoding is shown above.',
  vinMissing: 'No full VIN / chassis number reported for this vehicle.',
  sourcesToggle: 'Data Transparency — Status of Queried Datasets',
  sourcesDisclaimer: 'Data is retrieved live from data.gov.il (Israel Ministry of Transport) and NHTSA vPIC for informational purposes only. Always verify liens, stolen status, and mechanical condition before purchase.',
  sourceOk: 'Matched',
  sourceEmpty: 'No record',
  sourceError: 'Error',
  sourceSkipped: 'Skipped',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  footerNote: 'Luchit — Open-source app powered by official Israeli government open data (data.gov.il).',
  compareMetric: 'Metric',
  shareWhatsApp: 'Share on WhatsApp',
  shareVerdictWhatsApp: 'Send summary via WhatsApp',
  copyLink: 'Copy link',
  buyerScoreTitle: 'Buyer Confidence Score (Automated Check)',
  buyerScoreGood: 'Clean Records',
  buyerScoreCaution: 'Review Carefully',
  buyerScoreRisk: 'High Risk',
  buyerScoreRedFlags: 'Red Flags',
  buyerScoreWarnings: 'Items to Check',
  buyerScorePositives: 'Positive Signals',
  buyerScoreNotes: 'Additional Notes',
  buyerScoreDisclaimer:
    'Score reflects open data.gov.il records only and excludes insurance claims, liens, and mechanical condition — finish checks on INFOCAR & Liens Registry.',
  buyerScoreCheckHub: 'Insurance & Liens Checks',
  buyerScoreAriaLabel: 'Buyer confidence score out of 100',
  seoToolsHeading: 'All Free Israeli Vehicle Checks in One Place',
  seoToolsSub: 'Pick a focused check or enter a license plate above for a full 19-dataset MoT report.',
  seoFaqHeading: 'Frequently Asked Questions About License Plate Checks',
  seoAllToolsBack: 'Back to full check',
  seoTrySample: 'Try verified sample:',
  footerLinksLabel: 'Quick links to vehicle checks',
  registryLabels: {
    activePrivate: 'Active Private / Commercial',
    heavyTruck: 'Heavy Truck (>3.5t)',
    publicVehicles: 'Public Fleet (Bus / Taxi)',
    twoWheelers: 'Active Motorcycle / Scooter',
    personalImport: 'Personal Import',
    inactiveWithModel: 'Inactive (With Model Code)',
    inactiveWithoutModel: 'Inactive (No Model Code)',
    finalCancel: 'Scrapped (Final Cancel)',
  },
  featureLabels: {
    abs: 'Anti-lock Brakes (ABS)',
    esp: 'Stability Control (ESC/ESP)',
    ac: 'Air Conditioning',
    powerSteering: 'Power Steering',
    sunroof: 'Sunroof',
    alloyWheels: 'Alloy Wheels',
    laneAssist: 'Lane Departure Warning',
    activeLaneKeep: 'Active Lane Keeping',
    forwardCollision: 'Forward Collision Warning (FCW)',
    blindSpot: 'Blind Spot Monitoring',
    sideCollisionAvoid: 'Side Blind-Spot Collision Avoid',
    adaptiveCruise: 'Adaptive Cruise Control (ACC)',
    pedestrianDetect: 'Pedestrian Detection',
    cyclistDetect: 'Cyclist / Two-Wheeler Detection',
    aebVru: 'AEB for Pedestrians / Cyclists',
    brakeAssist: 'Brake Assist System (BAS)',
    reverseCamera: 'Rear-View Camera',
    reverseAutoBrake: 'Reverse Auto Braking',
    tpms: 'Tire Pressure Monitoring (TPMS)',
    seatbeltReminders: 'Seatbelt Reminders',
    autoHeadlights: 'Automatic Headlights',
    autoHighBeam: 'Auto High-Beam Control',
    trafficSigns: 'Traffic Sign Recognition',
    isaSpeed: 'Intelligent Speed Assist (ISA)',
  },
};

export const TRANSLATIONS: Record<Lang, Translations> = { he: HE, en: EN };

const HE_TO_EN_VALUES: Record<string, string> = {
  'בנזין': 'Petrol',
  'דיזל': 'Diesel',
  'חשמל': 'Electric (BEV)',
  'גפ"מ': 'LPG',
  'בנזין/גפ"מ': 'Petrol / LPG',
  'היברידי': 'Hybrid',
  'בנזין/חשמל': 'Hybrid (Petrol/EV)',
  'דיזל/חשמל': 'Hybrid (Diesel/EV)',
  'פרטי': 'Private',
  'סוחר': 'Dealer',
  'חברה': 'Company',
  'החכר': 'Leasing',
  'ליסינג': 'Leasing',
  'השכרה': 'Rental',
  'השכרה/החכר': 'Rental / Leasing',
  'אוטומטי': 'Automatic',
  'ידני': 'Manual',
  'הנעה רגילה': 'Standard ICE',
  'הנעה היברידית': 'Hybrid',
  'פלאג אין': 'Plug-in Hybrid',
  'הנעה חשמלית': 'Electric',
  'אין וו גרירה': 'No tow hitch',
  'יש וו גרירה': 'Tow hitch installed',
  'אדום': 'Red',
  'לבן': 'White',
  'שחור': 'Black',
  'אפור': 'Grey',
  'כסף': 'Silver',
  'כסף מטלי': 'Metallic Silver',
  'כחול': 'Blue',
  'ירוק': 'Green',
  'צהוב': 'Yellow',
  'כתום': 'Orange',
  'חום': 'Brown',
  'בז\'': 'Beige',
  'בורדו': 'Burgundy',
  'סגול': 'Purple',
  'פנאי-שטח': 'SUV / Crossover',
  'האצ\'בק': 'Hatchback',
  'סדאן': 'Sedan',
  'סטיישן': 'Wagon / Estate',
  'מסחרי': 'Commercial / Van',
  'קופה': 'Coupe',
  'מיניואן': 'Minivan',
  'אירופאית': 'European',
  'אמריקאית': 'American',
  'לא ידוע קוד': 'Not specified',
};

const COLOR_HEX_MAP: Record<string, string> = {
  'אדום': '#dc2626',
  'בורדו': '#881337',
  'לבן': '#f8fafc',
  'שחור': '#111827',
  'אפור': '#64748b',
  'כסף': '#cbd5e1',
  'כחול': '#2563eb',
  'תכלת': '#38bdf8',
  'ירוק': '#16a34a',
  'צהוב': '#eab308',
  'זהב': '#ca8a04',
  'כתום': '#ea580c',
  'חום': '#78350f',
  'בז': '#d6d3d1',
  'סגול': '#7e22ce',
};

export function translateGovValue(value: string | null | undefined, lang: Lang): string {
  if (!value) return lang === 'he' ? 'לא זמין' : 'Unavailable';
  const trimmed = value.trim();
  if (!trimmed) return lang === 'he' ? 'לא זמין' : 'Unavailable';
  if (lang === 'he') return trimmed;
  return HE_TO_EN_VALUES[trimmed] ?? trimmed;
}

export function getColorHex(colorName: string | null | undefined): string {
  if (!colorName) return '#94a3b8';
  for (const [key, hex] of Object.entries(COLOR_HEX_MAP)) {
    if (colorName.includes(key)) return hex;
  }
  return '#94a3b8';
}
