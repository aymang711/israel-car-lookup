import type { LicenseFeeEstimate, RegistrySource } from '../api/types';

/**
 * Official Israel Ministry of Transport annual license fee table (ILS)
 * Effective April 1, 2026 – March 31, 2027 (private & commercial vehicles up to 3,500 kg).
 * Columns correspond to age bands relative to 2026:
 *   [0]: 2024–2026 (0–3 years)
 *   [1]: 2021–2023 (4–6 years)
 *   [2]: 2017–2020 (7–10 years)
 *   [3]: <=2016   (11+ years)
 */
export const PRIVATE_LICENSE_FEE_MATRIX_2026: Record<number, readonly [number, number, number, number]> = {
  1: [1266, 1109, 972, 849],
  2: [1610, 1404, 1230, 1076],
  3: [1941, 1698, 1487, 1297],
  4: [2315, 1968, 1674, 1422],
  5: [2651, 2184, 1802, 1490],
  6: [3764, 2823, 2117, 1585],
  7: [5364, 3753, 2627, 1840],
};

export const BROADCASTING_FEE_2026 = 135;
export const TEST_STATION_FEE_ICE_2026 = 131.38;
export const TEST_STATION_FEE_EV_2026 = 110.69;
export const DISABLED_PERMIT_REDUCED_FEE_2026 = 27;

export const PRICE_GROUP_RANGES_2026: Record<number, { min: number; max: number | null }> = {
  1: { min: 0, max: 117000 },
  2: { min: 117001, max: 141000 },
  3: { min: 141001, max: 167000 },
  4: { min: 167001, max: 188000 },
  5: { min: 188001, max: 244000 },
  6: { min: 244001, max: 347000 },
  7: { min: 347001, max: null },
};

export function estimatePriceGroupFromMsrp(msrp: number | null | undefined): number | null {
  if (!msrp || msrp <= 0) return null;
  if (msrp <= 117000) return 1;
  if (msrp <= 141000) return 2;
  if (msrp <= 167000) return 3;
  if (msrp <= 188000) return 4;
  if (msrp <= 244000) return 5;
  if (msrp <= 347000) return 6;
  return 7;
}

export function getAgeBand(
  modelYear: number | null | undefined,
  referenceYear = 2026
): { band: '0-3' | '4-6' | '7-10' | '11+'; index: 0 | 1 | 2 | 3 } | null {
  if (!modelYear || modelYear < 1900) return null;
  const age = referenceYear - modelYear;
  if (age <= 2) return { band: '0-3', index: 0 }; // 2024–2026
  if (age <= 5) return { band: '4-6', index: 1 }; // 2021–2023
  if (age <= 9) return { band: '7-10', index: 2 }; // 2017–2020
  return { band: '11+', index: 3 }; // <=2016
}

export function isElectricFuel(fuel: string | null | undefined): boolean {
  if (!fuel) return false;
  const normalized = fuel.trim();
  return normalized.includes('חשמל') && !normalized.includes('בנזין') && !normalized.includes('דיזל');
}

export interface CalculateLicenseFeeInput {
  registrySource: RegistrySource;
  modelYear: number | null | undefined;
  wltpPriceGroup: number | null | undefined;
  importerMsrp: number | null | undefined;
  fuelType: string | null | undefined;
  engineCc: number | null | undefined;
  hasDisabledPermit: boolean;
  hadLeasingOrRental: boolean;
  referenceYear?: number;
}

export function calculateLicenseFee2026(input: CalculateLicenseFeeInput): LicenseFeeEstimate {
  const refYear = input.referenceYear ?? 2026;
  const isElectric = isElectricFuel(input.fuelType);
  const ageYears = input.modelYear ? Math.max(0, refYear - input.modelYear) : null;

  if (input.registrySource === 'twoWheelers') {
    let baseFee = 357;
    if (isElectric || (input.engineCc !== null && input.engineCc !== undefined && input.engineCc <= 50)) {
      baseFee = 52;
    } else if (input.engineCc !== null && input.engineCc !== undefined && input.engineCc <= 150) {
      baseFee = 194;
    }
    return {
      vehicleKind: 'motorcycle',
      priceGroup: null,
      priceGroupSource: 'none',
      ageBand: null,
      baseFee,
      broadcastingFee: 0,
      totalAnnualFee: baseFee,
      testStationFee: null,
      isElectric,
      isExemptFromPhysicalTest: false,
      requiresBrakeCert: ageYears !== null && ageYears >= 15,
      requiresSemiAnnualTest: ageYears !== null && ageYears >= 20,
      hasDisabledPermitDiscount: input.hasDisabledPermit,
      disabledPermitFee: DISABLED_PERMIT_REDUCED_FEE_2026,
    };
  }

  if (input.registrySource === 'heavyTruck') {
    return {
      vehicleKind: 'heavy',
      priceGroup: null,
      priceGroupSource: 'none',
      ageBand: null,
      baseFee: null,
      broadcastingFee: BROADCASTING_FEE_2026,
      totalAnnualFee: null,
      testStationFee: null,
      isElectric,
      isExemptFromPhysicalTest: false,
      requiresBrakeCert: ageYears !== null && ageYears >= 15,
      requiresSemiAnnualTest: ageYears !== null && ageYears >= 20,
      hasDisabledPermitDiscount: input.hasDisabledPermit,
      disabledPermitFee: DISABLED_PERMIT_REDUCED_FEE_2026,
    };
  }

  let priceGroup: number | null = null;
  let priceGroupSource: 'wltp' | 'msrp_estimated' | 'none' = 'none';

  if (input.wltpPriceGroup && input.wltpPriceGroup >= 1 && input.wltpPriceGroup <= 7) {
    priceGroup = input.wltpPriceGroup;
    priceGroupSource = 'wltp';
  } else {
    const estimated = estimatePriceGroupFromMsrp(input.importerMsrp);
    if (estimated) {
      priceGroup = estimated;
      priceGroupSource = 'msrp_estimated';
    }
  }

  const ageInfo = getAgeBand(input.modelYear, refYear);
  const row = priceGroup ? PRIVATE_LICENSE_FEE_MATRIX_2026[priceGroup] : null;
  const baseFee = row && ageInfo ? row[ageInfo.index] : null;
  const totalAnnualFee = baseFee !== null ? baseFee + BROADCASTING_FEE_2026 : null;

  const isExemptFromPhysicalTest =
    ageYears !== null &&
    (input.hadLeasingOrRental ? ageYears < 2 : ageYears < 3);

  return {
    vehicleKind: priceGroup !== null ? 'private' : 'unknown',
    priceGroup,
    priceGroupSource,
    ageBand: ageInfo?.band ?? null,
    baseFee,
    broadcastingFee: BROADCASTING_FEE_2026,
    totalAnnualFee,
    testStationFee: isElectric ? TEST_STATION_FEE_EV_2026 : TEST_STATION_FEE_ICE_2026,
    isElectric,
    isExemptFromPhysicalTest,
    requiresBrakeCert: ageYears !== null && ageYears >= 15,
    requiresSemiAnnualTest: ageYears !== null && ageYears >= 20,
    hasDisabledPermitDiscount: input.hasDisabledPermit,
    disabledPermitFee: DISABLED_PERMIT_REDUCED_FEE_2026,
  };
}
