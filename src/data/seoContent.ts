export type SeoRouteKey = 'home' | 'mileage' | 'test' | 'fee' | 'recall' | 'ownership';

export interface SeoRouteMeta {
  key: SeoRouteKey;
  path: string;
  titleHe: string;
  titleEn: string;
  h1He: string;
  h1En: string;
  descHe: string;
  descEn: string;
  cardTitleHe: string;
  cardTitleEn: string;
  cardSubHe: string;
  cardSubEn: string;
  guideTitleHe: string;
  guideTitleEn: string;
  guideBulletsHe: string[];
  guideBulletsEn: string[];
  samplePlate: string;
}

export interface SeoFaqItem {
  id: string;
  questionHe: string;
  answerHe: string;
  questionEn: string;
  answerEn: string;
}

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    key: 'home',
    path: '/',
    titleHe: 'לוחית — בדיקת רכב לפי מספר רישוי | חינם ממאגרי data.gov.il',
    titleEn: 'Luchit — Israel Car Lookup by License Plate | Free data.gov.il Check',
    h1He: 'בדקו כל רכב בישראל לפי מספר רישוי',
    h1En: 'Look up any Israeli vehicle by license plate',
    descHe:
      'מפרט טכני ו-WLTP, בטיחות ADAS, קילומטראז׳, היסטוריית בעלויות, ריקולים פתוחים, אגרת רישוי 2026, פענוח VIN וציון ביטחון לקונה — ישירות ממאגרי data.gov.il.',
    descEn:
      'WLTP technical specs, ADAS safety systems, odometer & ownership timeline, open recalls, 2026 annual license fee, VIN decoder, and buyer confidence score — straight from data.gov.il.',
    cardTitleHe: 'בדיקת רכב מלאה',
    cardTitleEn: 'Full Vehicle Report',
    cardSubHe: '19 מאגרי משרד התחבורה, מפרט, בטיחות, VIN וציון ביטחון לקונה.',
    cardSubEn: '19 MoT datasets: specs, safety, VIN, and buyer confidence score.',
    guideTitleHe: 'מה נבדק בכל דוח בלוחית?',
    guideTitleEn: 'What does every Luchit report check?',
    guideBulletsHe: [
      'בדיקה חיה מול 8 מאגרי רישוי (פרטי, מסחרי, דו-גלגלי, כבד, ציבורי, יבוא אישי, לא פעיל וביטול סופי).',
      'ניתוח ציון ביטחון לקונה עם דגלים אדומים, אזהרות והמלצות בדיקה.',
      'חישוב אגרת רישוי שנתית 2026–2027 והשוואת שני רכבים זה לצד זה.',
    ],
    guideBulletsEn: [
      'Live lookup across 8 vehicle registries (private, commercial, motorcycles, heavy, public, import, inactive, scrapped).',
      'Buyer confidence score highlighting red flags, warnings, and clean signals.',
      '2026–2027 annual license fee estimate plus side-by-side car comparison.',
    ],
    samplePlate: '36181801',
  },
  {
    key: 'mileage',
    path: '/mileage',
    titleHe: 'בדיקת קילומטראז׳ לפי מספר רכב בחינם | לוחית',
    titleEn: 'Free Odometer & Mileage Check by Israeli Plate | Luchit',
    h1He: 'בדיקת קילומטראז׳ לפי מספר רכב',
    h1En: 'Check Odometer & Mileage by License Plate',
    descHe:
      'בדקו בחינם את הקילומטראז׳ האחרון שדווח במכון הרישוי בטסט, חשבו ממוצע שנתי והשוו לממוצע בישראל (~16,000 ק״מ/שנה).',
    descEn:
      'Check the latest odometer reading logged at the annual inspection station and compare annual km/yr against the ~16,000 km/yr Israeli average.',
    cardTitleHe: 'בדיקת קילומטראז׳',
    cardTitleEn: 'Mileage Check',
    cardSubHe: 'ק״מ אחרון מהטסט והשוואה לממוצע השנתי הארצי.',
    cardSubEn: 'Last inspection km reading vs. Israeli annual average.',
    guideTitleHe: 'איך לזהות קילומטראז׳ חריג לפני קנייה?',
    guideTitleEn: 'How to spot unusual mileage before buying',
    guideBulletsHe: [
      'השוו את מד האוץ ברכב עצמו לנתון שדווח בטסט האחרון במאגר משרד התחבורה — אם מד האוץ נמוך מהרישום, זהו דגל אדום חמור.',
      'הממוצע בישראל הוא כ-16,000 ק״מ בשנה. מעל 20,000 ק״מ/שנה נחשב נסועה גבוהה ומעל 28,000 ק״מ/שנה נסועה חריגה.',
      'נתוני הקילומטראז׳ הפתוחים זמינים בעיקר לרכבים פרטיים פעילים משנת ייצור 2017 ואילך.',
    ],
    guideBulletsEn: [
      'Compare the physical dashboard reading to the last recorded test odometer — a lower number on the dash is a major red flag.',
      'The Israeli benchmark is ~16,000 km/yr. Above 20,000 km/yr is high usage; above 28,000 km/yr is very high.',
      'Open MoT mileage records primarily cover active private passenger cars from model year 2017 onward.',
    ],
    samplePlate: '36181801',
  },
  {
    key: 'test',
    path: '/test-check',
    titleHe: 'בדיקת תוקף טסט ורישיון רכב לפי מספר רישוי | לוחית',
    titleEn: 'Vehicle Test (Inspection) Validity Check | Luchit',
    h1He: 'בדיקת תוקף טסט ורישיון רכב',
    h1En: 'Check Annual Test & Registration Validity',
    descHe:
      'גלו תוך שניות האם לרכב יש טסט בתוקף, מתי בוצע הטסט האחרון, כמה ימים נותרו לחידוש והאם הרכב הורד מהכביש.',
    descEn:
      'Verify instantly whether an Israeli vehicle has a valid annual inspection (test), days until renewal, or inactive/scrapped status.',
    cardTitleHe: 'בדיקת תוקף טסט',
    cardTitleEn: 'Test Validity Check',
    cardSubHe: 'תאריך טסט אחרון, ימים לחידוש וזיהוי רכב לא פעיל.',
    cardSubEn: 'Last inspection date, renewal countdown & road status.',
    guideTitleHe: 'מה חשוב לבדוק לגבי תוקף הטסט?',
    guideTitleEn: 'Key test-validity rules in Israel',
    guideBulletsHe: [
      'אסור לנהוג ברכב שפג תוקפו — בנוסף, כיסוי ביטוחי עלול להיפגע במקרה תאונה ללא רישיון רכב תקף.',
      'ניתן לשלם את אגרת הרישוי ולגשת לטסט עד 60 יום לפני מועד הפקיעה.',
      'רכב בן 15+ שנים מחויב באישור בלמים ממוסך מורשה, ורכב בן 20+ שנים (מיושן) עובר טסט כל חצי שנה.',
    ],
    guideBulletsEn: [
      'Driving with an expired test is illegal and may jeopardize insurance coverage during a claim.',
      'License fees can be paid and the physical test performed up to 60 days before expiration.',
      'Vehicles aged 15+ require a garage brake certificate; vehicles aged 20+ require semi-annual inspections.',
    ],
    samplePlate: '51932703',
  },
  {
    key: 'fee',
    path: '/license-fee',
    titleHe: 'מחשבון אגרת רישוי 2026 לפי מספר רכב | לוחית',
    titleEn: '2026 Israeli Car License Fee Calculator | Luchit',
    h1He: 'מחשבון אגרת רישוי 2026 לפי מספר רכב',
    h1En: '2026 Annual License Fee Calculator',
    descHe:
      'חישוב אגרת רישוי שנתית רשמית לפי לוח משרד התחבורה התקף מ-1.4.2026 עד 31.3.2027, כולל קבוצת מחיר, אגרת שידור ועלות טסט.',
    descEn:
      'Official April 2026 – March 2027 Ministry of Transport license fee calculation based on price group, vehicle age, broadcasting levy, and test station fee.',
    cardTitleHe: 'אגרת רישוי 2026',
    cardTitleEn: '2026 License Fee',
    cardSubHe: 'חישוב רשמי לפי קבוצת מחיר (1–7), גיל ועלות טסט במכון.',
    cardSubEn: 'Official matrix by price group (1–7), age band & test fee.',
    guideTitleHe: 'איך נקבעת אגרת הרישוי השנתית בישראל?',
    guideTitleEn: 'How annual license fees are calculated',
    guideBulletsHe: [
      'האגרה נקבעת לפי קבוצת המחיר של הרכב כחדש (1–7) ומדרגת הגיל (0–3, 4–6, 7–10, 11+ שנים).',
      'לרכב פרטי נוספת אגרת תאגיד השידור בסך 135 ₪ בשנה (לדו-גלגלי לא חלה אגרת שידור).',
      'מאז 2025 אין הנחה באגרת הרישוי לרכב חשמלי פרטי, אך עלות הטסט במכון הרישוי מופחתת.',
    ],
    guideBulletsEn: [
      'Fees are determined by the car’s new price group (1–7) and age bracket (0–3, 4–6, 7–10, 11+ years).',
      'Private cars include a ₪135 annual broadcasting levy (exempt for motorcycles).',
      'Since 2025, private EVs pay the standard price-group license fee; only the test-station fee is discounted.',
    ],
    samplePlate: '51932703',
  },
  {
    key: 'recall',
    path: '/recall',
    titleHe: 'בדיקת ריקול לרכב לפי מספר רישוי | קריאות שירות פתוחות | לוחית',
    titleEn: 'Open Safety Recall Check by Israeli License Plate | Luchit',
    h1He: 'בדיקת ריקול לרכב לפי מספר רישוי',
    h1En: 'Check Open Safety Recalls by Plate',
    descHe:
      'בדקו בזמן אמת האם לרכב יש קריאת שירות (ריקול) בטיחותית פתוחה במשרד התחבורה, כולל תיאור התקלה ופרטי היבואן המטפל.',
    descEn:
      'Live verification against the Ministry of Transport outstanding safety recall registry, including defect descriptions, repair methods, and importer contacts.',
    cardTitleHe: 'בדיקת ריקולים',
    cardTitleEn: 'Safety Recalls',
    cardSubHe: 'איתור קריאות שירות פתוחות שחוסמות חידוש טסט.',
    cardSubEn: 'Detect open safety recalls that block license renewal.',
    guideTitleHe: 'למה חובה לבדוק ריקול לפני שקונים רכב?',
    guideTitleEn: 'Why checking open recalls matters',
    guideBulletsHe: [
      'בישראל לא ניתן לחדש את רישיון הרכב (טסט) כל עוד רשום ריקול בטיחותי פתוח שלא בוצע.',
      'התיקון מבוצע חינם אצל היבואן המורשה — כולל חלקי חילוף ושעות עבודה.',
      'אם מתגלה ריקול פתוח, ודאו עם המוכר האם נקבע תור ותעדו את ביצוע התיקון לפני העברת הבעלות.',
    ],
    guideBulletsEn: [
      'Vehicle registration cannot be renewed in Israel while an open safety recall remains unresolved.',
      'Recall repairs are completely free at the authorized Israeli importer service center.',
      'Ask the seller to complete any open recall repair and show proof before transferring ownership.',
    ],
    samplePlate: '1001160',
  },
  {
    key: 'ownership',
    path: '/ownership',
    titleHe: 'בדיקת היסטוריית בעלויות, ידיים וליסינג לפי מספר רכב | לוחית',
    titleEn: 'Ownership History, Hands & Leasing Check | Luchit',
    h1He: 'בדיקת בעלויות, ידיים וליסינג לפי מספר רכב',
    h1En: 'Check Ownership Timeline, Hands & Leasing',
    descHe:
      'צפו ברצף הבעלויות המלא לפי רבעונים: גלו עבר של ליסינג, השכרה או חברה וקבלו ספירת ידיים נכונה ללא העברות לסוחר.',
    descEn:
      'View the complete quarterly ownership timeline: detect prior leasing, rental, or company use with accurate owner counts excluding dealer transfers.',
    cardTitleHe: 'ידיים וליסינג',
    cardTitleEn: 'Hands & Leasing',
    cardSubHe: 'ציר זמן בעלויות מלא ללא ספירת תו סחר.',
    cardSubEn: 'Full timeline excluding licensed dealer transfers.',
    guideTitleHe: 'איך לקרוא נכון את היסטוריית הבעלויות בישראל?',
    guideTitleEn: 'Understanding Israeli ownership records',
    guideBulletsHe: [
      'העברה לסוחר רכב מורשה (תו סחר) אינה מוסיפה ״יד״ ברישיון — לוחית מסננת אותה אוטומטית מהספירה.',
      'בעלות ״החכר״ מציינת ליסינג, ובעלות ״השכרה״ מציינת חברת השכרה — שתיהן מצריכות בדיקת הפחתת מחירון.',
      'ריבוי החלפות ידיים בתקופה קצרה הוא סימן אזהרה שכדאי לברר לפני קנייה.',
    ],
    guideBulletsEn: [
      'Transfers to licensed car dealers (סוחר) do not add an owner hand in Israel — Luchit excludes them automatically.',
      '״החכר״ denotes leasing and ״השכרה״ denotes rental — both affect market valuation and resale.',
      'Frequent ownership changes within a short period are a warning sign worth verifying.',
    ],
    samplePlate: '36181801',
  },
];

export function resolveSeoRoute(pathname: string): SeoRouteKey {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  const match = SEO_ROUTES.find((r) => r.path === clean);
  return match ? match.key : 'home';
}

export function getSeoRoute(key: SeoRouteKey): SeoRouteMeta {
  return SEO_ROUTES.find((r) => r.key === key) ?? SEO_ROUTES[0];
}

// Hebrew Q&As MUST match the FAQPage JSON-LD inside index.html verbatim.
export const SEO_FAQ_ITEMS: SeoFaqItem[] = [
  {
    id: 'faq-free-check',
    questionHe: 'איך בודקים רכב לפי מספר רישוי בחינם?',
    answerHe:
      'מזינים את מספר הרישוי (5 עד 8 ספרות) בתיבת החיפוש באתר לוחית ומקבלים דוח מיידי וחינמי מ-19 מאגרי משרד התחבורה ו-data.gov.il, כולל מפרט טכני, תוקף טסט, קילומטראז׳, בעלויות, ריקולים, אגרת רישוי 2026 וציון ביטחון לקונה.',
    questionEn: 'How do I check an Israeli car by license plate for free?',
    answerEn:
      'Enter the 5-to-8 digit license plate in Luchit’s search bar to generate an instant free report from 19 Ministry of Transport / data.gov.il registries — including specs, test validity, mileage, ownership history, recalls, 2026 license fee, and buyer confidence score.',
  },
  {
    id: 'faq-sources',
    questionHe: 'מאיפה מגיעים הנתונים באתר לוחית והאם הם אמינים?',
    answerHe:
      'כל הנתונים נשלפים בזמן אמת ישירות ממאגרי המידע הפתוחים של ממשלת ישראל (data.gov.il — משרד התחבורה) וממאגר NHTSA vPIC לפענוח מספרי שלדה (VIN).',
    questionEn: 'Where does Luchit’s data come from and is it reliable?',
    answerEn:
      'Every lookup queries live open datasets published by the Government of Israel (data.gov.il — Ministry of Transport), supplemented by NHTSA vPIC for VIN / chassis decoding.',
  },
  {
    id: 'faq-mileage',
    questionHe: 'איך בודקים קילומטראז׳ (מד אוץ) של רכב משומש?',
    answerHe:
      'בעמוד הבדיקה מוצג הקילומטראז׳ האחרון שדווח במכון הרישוי בטסט השנתי, לצד ממוצע שנתי משוער והשוואה לממוצע בישראל (כ-16,000 ק״מ בשנה). נתוני קילומטראז׳ זמינים במאגר הממשלתי בעיקר לרכבים פרטיים משנת 2017 ואילך.',
    questionEn: 'How can I check a used car’s odometer mileage?',
    answerEn:
      'Each report displays the last odometer reading logged at the annual inspection station alongside estimated km/year compared to the Israeli benchmark (~16,000 km/yr). Open mileage records mainly cover private cars from 2017 onward.',
  },
  {
    id: 'faq-dealer-hands',
    questionHe: 'האם העברת בעלות לסוחר רכב מוסיפה יד ברישיון?',
    answerHe:
      'לא. בישראל, העברת רכב לסוחר מורשה (תו סחר) אינה נספרת כ״יד״ נוספת. לוחית מציגה את ציר הזמן המלא של הבעלויות ומספרת רק ידיים פרטיות, חברה, ליסינג או השכרה.',
    questionEn: 'Does transferring a car to a dealer add an owner hand?',
    answerEn:
      'No. Under Israeli rules, transfers to a licensed car dealer (סוחר) do not increment the owner count. Luchit displays the full timeline and counts only private, company, leasing, and rental hands.',
  },
  {
    id: 'faq-recalls',
    questionHe: 'איך יודעים אם לרכב יש ריקול בטיחותי פתוח?',
    answerHe:
      'כל חיפוש בודק בזמן אמת את מאגר קריאות השירות הפתוחות של משרד התחבורה. אם נמצא ריקול פתוח, מוצגים פרטי התקלה, אופן התיקון ופרטי היבואן — שכן בישראל לא ניתן לחדש רישיון רכב עם ריקול פתוח.',
    questionEn: 'How do I check if a car has an open safety recall?',
    answerEn:
      'Every search checks the Ministry of Transport’s open recall registry live. If an open recall exists, defect details, repair method, and importer contact details are shown — because Israeli registration cannot be renewed until recalls are resolved.',
  },
  {
    id: 'faq-fee',
    questionHe: 'איך מחושבת אגרת הרישוי השנתית לרכב ב-2026?',
    answerHe:
      'אגרת הרישוי השנתית מחושבת לפי קבוצת המחיר של הרכב כחדש (קבוצות 1 עד 7) ולפי גיל הרכב, בתוספת אגרת תאגיד השידור (135 ₪ לרכב פרטי). בלוחית מוצג גם מחיר הטסט במכון ותחולת כללי גיל (פטור מטסט בשנים ראשונות, אישור בלמים בגיל 15+, וטסט חצי שנתי בגיל 20+).',
    questionEn: 'How is the 2026 annual Israeli license fee calculated?',
    answerEn:
      'It is based on the vehicle’s original price group (1–7) and age bracket, plus the ₪135 broadcasting levy for private cars. Luchit also displays test-station fees and age rules (initial test exemption, 15+ brake cert, 20+ semi-annual tests).',
  },
  {
    id: 'faq-accidents-liens',
    questionHe: 'האם אפשר לבדוק תאונות, עבר ביטוחי, שעבודים או רכב גנוב לפי מספר רכב?',
    answerHe:
      'מטעמי פרטיות, בישראל אין API ציבורי הפתוח לפי מספר רישוי בלבד לעבר ביטוחי, שעבודים או רכב גנוב. בכל דוח בלוחית תמצאו כפתור שמעתיק את מספר הרכב ופותח ישירות את השירות הרשמי: מרכז הסליקה (INFOCAR), רשם המשכונות, משטרת ישראל והר הביטוח.',
    questionEn: 'Can I check accidents, insurance claims, liens, or stolen status by plate?',
    answerEn:
      'For privacy reasons, Israel has no open plate-only API for claims history, liens, or stolen records. Every Luchit report provides one-click copy-and-open shortcuts straight to INFOCAR, the Liens Registry, Israel Police, and Har HaBituach.',
  },
  {
    id: 'faq-vehicle-types',
    questionHe: 'אילו סוגי רכבים אפשר לבדוק באתר לוחית?',
    answerHe:
      'ניתן לבדוק רכבים פרטיים ומסחריים פעילים, רכבים חשמליים והיברידיים, אופנועים ודו-גלגלי, רכב ציבורי (מוניות ואוטובוסים), רכב כבד מעל 3.5 טון, יבוא אישי, רכבים לא פעילים ורכבים שירדו מהכביש (ביטול סופי).',
    questionEn: 'Which vehicle types can be checked on Luchit?',
    answerEn:
      'Active private and commercial cars, EVs and hybrids, motorcycles/scooters, public vehicles (taxis and buses), heavy trucks (>3.5t), personal imports, inactive vehicles, and scrapped (final cancellation) records.',
  },
];
