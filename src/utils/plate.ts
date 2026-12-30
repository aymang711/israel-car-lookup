export function sanitizePlate(input: string): string {
  return input.replace(/\D/g, '').slice(0, 8);
}

export function isValidPlate(input: string): boolean {
  const digits = sanitizePlate(input);
  return digits.length >= 5 && digits.length <= 8;
}

export function formatPlate(input: string | number): string {
  const digits = sanitizePlate(String(input));
  if (digits.length === 8) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
  }
  if (digits.length === 7) {
    return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
  }
  if (digits.length === 6) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  }
  if (digits.length === 5) {
    return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  }
  return digits;
}

export function formatYearMonth(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—';
  const raw = String(value).replace(/\D/g, '');
  if (raw.length === 6) {
    return `${raw.slice(4, 6)}/${raw.slice(0, 4)}`;
  }
  const match = String(value).match(/^(\d{4})-(\d{1,2})$/);
  if (match) {
    return `${match[2].padStart(2, '0')}/${match[1]}`;
  }
  return String(value);
}

export function formatCkanDate(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—';
  const str = String(value).trim();
  if (/^\d{8}$/.test(str)) {
    return `${str.slice(6, 8)}/${str.slice(4, 6)}/${str.slice(0, 4)}`;
  }
  const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }
  return formatYearMonth(str);
}

export function formatCurrency(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return '—';
  return `₪${Math.round(amount).toLocaleString('en-US')}`;
}

export function formatCurrencyExact(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return '—';
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  return `₪${amount.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: hasDecimals ? 2 : 0,
  })}`;
}

const SPEED_RATINGS: Record<string, number> = {
  J: 100,
  K: 110,
  L: 120,
  M: 130,
  N: 140,
  P: 150,
  Q: 160,
  R: 170,
  S: 180,
  T: 190,
  U: 200,
  H: 210,
  V: 240,
  W: 270,
  Y: 300,
  ZR: 240,
};

const LOAD_INDEX_KG: Record<number, number> = {
  60: 250, 62: 265, 65: 290, 67: 307, 68: 315, 70: 335, 71: 345, 72: 355,
  73: 365, 74: 375, 75: 387, 76: 400, 77: 412, 78: 425, 79: 437, 80: 450,
  81: 462, 82: 475, 83: 487, 84: 500, 85: 515, 86: 530, 87: 545, 88: 560,
  89: 580, 90: 600, 91: 615, 92: 630, 93: 650, 94: 670, 95: 690, 96: 710,
  97: 730, 98: 750, 99: 775, 100: 800, 101: 825, 102: 850, 103: 875, 104: 900,
  105: 925, 106: 950, 107: 975, 108: 1000, 109: 1030, 110: 1060, 111: 1090,
  112: 1120, 114: 1180, 116: 1250, 118: 1320, 120: 1400, 121: 1450,
};

export function decodeTireSpeed(code: string | null | undefined): number | null {
  if (!code) return null;
  const norm = code.trim().toUpperCase();
  return SPEED_RATINGS[norm] ?? null;
}

export function decodeTireLoad(code: number | null | undefined): number | null {
  if (code === null || code === undefined) return null;
  return LOAD_INDEX_KG[code] ?? null;
}

export function normalizeWebsiteUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes('.')) return `https://${trimmed.toLowerCase()}`;
  return null;
}
