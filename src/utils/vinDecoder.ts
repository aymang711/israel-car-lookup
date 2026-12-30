import type { DecodedVin, NhtsaVinData } from '../api/types';

interface WmiEntry {
  makeEn: string;
  makeHe: string;
  countryEn: string;
  countryHe: string;
}

const WMI_3: Record<string, WmiEntry> = {
  TMB: { makeEn: 'Škoda', makeHe: 'סקודה', countryEn: 'Czech Republic', countryHe: 'צ׳כיה' },
  TMA: { makeEn: 'Hyundai', makeHe: 'יונדאי', countryEn: 'Czech Republic', countryHe: 'צ׳כיה' },
  KMH: { makeEn: 'Hyundai', makeHe: 'יונדאי', countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  KM8: { makeEn: 'Hyundai', makeHe: 'יונדאי', countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  NLH: { makeEn: 'Hyundai', makeHe: 'יונדאי', countryEn: 'Turkey', countryHe: 'טורקיה' },
  KNA: { makeEn: 'Kia', makeHe: 'קיה', countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  KND: { makeEn: 'Kia', makeHe: 'קיה', countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  U5Y: { makeEn: 'Kia', makeHe: 'קיה', countryEn: 'Slovakia', countryHe: 'סלובקיה' },
  JTD: { makeEn: 'Toyota', makeHe: 'טויוטה', countryEn: 'Japan', countryHe: 'יפן' },
  JTN: { makeEn: 'Toyota', makeHe: 'טויוטה', countryEn: 'Japan', countryHe: 'יפן' },
  NMT: { makeEn: 'Toyota', makeHe: 'טויוטה', countryEn: 'Turkey', countryHe: 'טורקיה' },
  SB1: { makeEn: 'Toyota', makeHe: 'טויוטה', countryEn: 'United Kingdom', countryHe: 'בריטניה' },
  VNK: { makeEn: 'Toyota', makeHe: 'טויוטה', countryEn: 'France', countryHe: 'צרפת' },
  JTJ: { makeEn: 'Lexus', makeHe: 'לקסוס', countryEn: 'Japan', countryHe: 'יפן' },
  JMZ: { makeEn: 'Mazda', makeHe: 'מאזדה', countryEn: 'Japan', countryHe: 'יפן' },
  JM1: { makeEn: 'Mazda', makeHe: 'מאזדה', countryEn: 'Japan', countryHe: 'יפן' },
  JMB: { makeEn: 'Mitsubishi', makeHe: 'מיצובישי', countryEn: 'Japan', countryHe: 'יפן' },
  JF1: { makeEn: 'Subaru', makeHe: 'סובארו', countryEn: 'Japan', countryHe: 'יפן' },
  JHM: { makeEn: 'Honda', makeHe: 'הונדה', countryEn: 'Japan', countryHe: 'יפן' },
  SJN: { makeEn: 'Nissan', makeHe: 'ניסאן', countryEn: 'United Kingdom', countryHe: 'בריטניה' },
  JN1: { makeEn: 'Nissan', makeHe: 'ניסאן', countryEn: 'Japan', countryHe: 'יפן' },
  TSM: { makeEn: 'Suzuki', makeHe: 'סוזוקי', countryEn: 'Hungary', countryHe: 'הונגריה' },
  MPA: { makeEn: 'Isuzu', makeHe: 'איסוזו', countryEn: 'Thailand', countryHe: 'תאילנד' },
  WVW: { makeEn: 'Volkswagen', makeHe: 'פולקסווגן', countryEn: 'Germany', countryHe: 'גרמניה' },
  WV1: { makeEn: 'Volkswagen Commercial', makeHe: 'פולקסווגן מסחריות', countryEn: 'Germany', countryHe: 'גרמניה' },
  WAU: { makeEn: 'Audi', makeHe: 'אאודי', countryEn: 'Germany', countryHe: 'גרמניה' },
  WBA: { makeEn: 'BMW', makeHe: 'ב.מ.וו', countryEn: 'Germany', countryHe: 'גרמניה' },
  WBY: { makeEn: 'BMW i', makeHe: 'ב.מ.וו חשמלי', countryEn: 'China / Germany', countryHe: 'סין / גרמניה' },
  WDB: { makeEn: 'Mercedes-Benz', makeHe: 'מרצדס-בנץ', countryEn: 'Germany', countryHe: 'גרמניה' },
  W1K: { makeEn: 'Mercedes-Benz', makeHe: 'מרצדס-בנץ', countryEn: 'Germany', countryHe: 'גרמניה' },
  WDC: { makeEn: 'Mercedes-Benz', makeHe: 'מרצדס-בנץ', countryEn: 'Germany', countryHe: 'גרמניה' },
  VSS: { makeEn: 'SEAT / Cupra', makeHe: 'סיאט / קופרה', countryEn: 'Spain', countryHe: 'ספרד' },
  VF1: { makeEn: 'Renault', makeHe: 'רנו', countryEn: 'France', countryHe: 'צרפת' },
  VF3: { makeEn: 'Peugeot', makeHe: 'פיג׳ו', countryEn: 'France', countryHe: 'צרפת' },
  VF7: { makeEn: 'Citroën', makeHe: 'סיטרואן', countryEn: 'France', countryHe: 'צרפת' },
  UU1: { makeEn: 'Dacia', makeHe: 'דאצ׳יה', countryEn: 'Romania', countryHe: 'רומניה' },
  WF0: { makeEn: 'Ford', makeHe: 'פורד', countryEn: 'Germany / Europe', countryHe: 'גרמניה / אירופה' },
  '1FA': { makeEn: 'Ford', makeHe: 'פורד', countryEn: 'United States', countryHe: 'ארצות הברית' },
  '5YJ': { makeEn: 'Tesla', makeHe: 'טסלה', countryEn: 'United States', countryHe: 'ארצות הברית' },
  LRW: { makeEn: 'Tesla', makeHe: 'טסלה', countryEn: 'China', countryHe: 'סין' },
  XP7: { makeEn: 'Tesla', makeHe: 'טסלה', countryEn: 'Germany', countryHe: 'גרמניה' },
  LGX: { makeEn: 'BYD', makeHe: 'BYD', countryEn: 'China', countryHe: 'סין' },
  LSJ: { makeEn: 'MG (SAIC)', makeHe: 'MG (SAIC)', countryEn: 'China', countryHe: 'סין' },
  LB3: { makeEn: 'Geely', makeHe: 'ג׳ילי', countryEn: 'China', countryHe: 'סין' },
  L6T: { makeEn: 'Geely', makeHe: 'ג׳ילי', countryEn: 'China', countryHe: 'סין' },
  LVV: { makeEn: 'Chery', makeHe: 'צ׳רי', countryEn: 'China', countryHe: 'סין' },
  JYJ: { makeEn: 'Yamaha', makeHe: 'ימאהה', countryEn: 'Japan', countryHe: 'יפן' },
  JYA: { makeEn: 'Yamaha', makeHe: 'ימאהה', countryEn: 'Japan', countryHe: 'יפן' },
  YV1: { makeEn: 'Volvo', makeHe: 'וולוו', countryEn: 'Sweden', countryHe: 'שוודיה' },
  ZFA: { makeEn: 'Fiat', makeHe: 'פיאט', countryEn: 'Italy', countryHe: 'איטליה' },
  ZAR: { makeEn: 'Alfa Romeo', makeHe: 'אלפא רומיאו', countryEn: 'Italy', countryHe: 'איטליה' },
  SAL: { makeEn: 'Land Rover', makeHe: 'לנד רובר', countryEn: 'United Kingdom', countryHe: 'בריטניה' },
  SAD: { makeEn: 'Jaguar', makeHe: 'יגואר', countryEn: 'United Kingdom', countryHe: 'בריטניה' },
};

const WMI_2: Record<string, { countryEn: string; countryHe: string }> = {
  JS: { countryEn: 'Japan', countryHe: 'יפן' },
  JT: { countryEn: 'Japan', countryHe: 'יפן' },
  JM: { countryEn: 'Japan', countryHe: 'יפן' },
  JN: { countryEn: 'Japan', countryHe: 'יפן' },
  JH: { countryEn: 'Japan', countryHe: 'יפן' },
  KM: { countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  KN: { countryEn: 'South Korea', countryHe: 'דרום קוריאה' },
  TM: { countryEn: 'Czech Republic', countryHe: 'צ׳כיה' },
  WV: { countryEn: 'Germany', countryHe: 'גרמניה' },
  WB: { countryEn: 'Germany', countryHe: 'גרמניה' },
  WD: { countryEn: 'Germany', countryHe: 'גרמניה' },
  VF: { countryEn: 'France', countryHe: 'צרפת' },
  VS: { countryEn: 'Spain', countryHe: 'ספרד' },
  SB: { countryEn: 'United Kingdom', countryHe: 'בריטניה' },
  SJ: { countryEn: 'United Kingdom', countryHe: 'בריטניה' },
  MP: { countryEn: 'Thailand', countryHe: 'תאילנד' },
  LG: { countryEn: 'China', countryHe: 'סין' },
  LS: { countryEn: 'China', countryHe: 'סין' },
  LR: { countryEn: 'China', countryHe: 'סין' },
  LB: { countryEn: 'China', countryHe: 'סין' },
  LV: { countryEn: 'China', countryHe: 'סין' },
  NL: { countryEn: 'Turkey', countryHe: 'טורקיה' },
  NM: { countryEn: 'Turkey', countryHe: 'טורקיה' },
};

const YEAR_CODES = 'ABCDEFGHJKLMNPRSTVWXY123456789';

function decodeRegion(char: string): { en: string; he: string } {
  if ('ABCDEFGH'.includes(char)) return { en: 'Africa', he: 'אפריקה' };
  if ('JKLMNPR'.includes(char)) return { en: 'Asia', he: 'אסיה' };
  if ('STUVWXYZ'.includes(char)) return { en: 'Europe', he: 'אירופה' };
  if ('12345'.includes(char)) return { en: 'North America', he: 'צפון אמריקה' };
  if ('67'.includes(char)) return { en: 'Oceania', he: 'אוקיאניה' };
  if ('89'.includes(char)) return { en: 'South America', he: 'דרום אמריקה' };
  return { en: 'Unknown', he: 'לא ידוע' };
}

function decodeModelYear(char: string, hintYear?: number | null): number | null {
  const idx = YEAR_CODES.indexOf(char);
  if (idx === -1) return null;
  const candidate1980 = 1980 + idx;
  const candidate2010 = 2010 + idx;
  const maxYear = new Date().getFullYear() + 2;

  if (hintYear) {
    if (Math.abs(candidate2010 - hintYear) <= Math.abs(candidate1980 - hintYear)) {
      return candidate2010 <= maxYear ? candidate2010 : candidate1980;
    }
    return candidate1980;
  }

  return candidate2010 <= maxYear ? candidate2010 : candidate1980;
}

const TRANSLITERATE: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8,
  J: 1, K: 2, L: 3, M: 4, N: 5, P: 7, R: 9,
  S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
  '0': 0, '1': 1, '2': 2, '3': 3, '4': 4,
  '5': 5, '6': 6, '7': 7, '8': 8, '9': 9,
};

const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];

export function verifyVinCheckDigit(vin: string): boolean | null {
  const clean = vin.trim().toUpperCase();
  if (clean.length !== 17) return null;
  // Check digit validation is mandatory only for North American VINs (1-5); European/Asian VINs often use pos 9 as VDS.
  if (!'12345'.includes(clean[0])) return null;
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    const val = TRANSLITERATE[clean[i]];
    if (val === undefined) return false;
    sum += val * WEIGHTS[i];
  }
  const remainder = sum % 11;
  const expected = remainder === 10 ? 'X' : String(remainder);
  return clean[8] === expected;
}

export function normalizeVin(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const clean = raw.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  return clean.length >= 11 ? clean : null;
}

export function cleanNhtsaData(raw: Record<string, string | undefined> | null | undefined): Partial<NhtsaVinData> | null {
  if (!raw) return null;
  const keys: (keyof NhtsaVinData)[] = [
    'Make',
    'Model',
    'ModelYear',
    'PlantCountry',
    'PlantCity',
    'BodyClass',
    'DriveType',
    'EngineCylinders',
    'DisplacementL',
    'FuelTypePrimary',
    'Manufacturer',
    'VehicleType',
    'AirBagLocFront',
    'AirBagLocSide',
    'ABS',
    'ESC',
  ];
  const result: Partial<NhtsaVinData> = {};
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === 'string' && value.trim() !== '' && value.trim().toLowerCase() !== 'not applicable') {
      result[key] = value.trim();
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

export function decodeVinLocal(
  rawVin: string,
  hintYear?: number | null,
  nhtsa?: Partial<NhtsaVinData> | null
): DecodedVin | null {
  const vin = normalizeVin(rawVin);
  if (!vin) return null;

  const wmi = vin.slice(0, 3);
  const vds = vin.slice(3, 9);
  const vis = vin.slice(9, 17);
  const region = decodeRegion(vin[0]);
  const entry3 = WMI_3[wmi];
  const entry2 = WMI_2[vin.slice(0, 2)];

  const modelYear = vin.length === 17 ? decodeModelYear(vin[9], hintYear) : null;

  return {
    vin,
    wmi,
    vds,
    vis,
    regionEn: region.en,
    regionHe: region.he,
    countryEn: entry3?.countryEn ?? entry2?.countryEn ?? nhtsa?.PlantCountry ?? null,
    countryHe: entry3?.countryHe ?? entry2?.countryHe ?? null,
    manufacturerEn: entry3?.makeEn ?? nhtsa?.Make ?? null,
    manufacturerHe: entry3?.makeHe ?? null,
    modelYear,
    checkDigitValid: verifyVinCheckDigit(vin),
    nhtsa: nhtsa ?? null,
  };
}
