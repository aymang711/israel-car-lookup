import { describe, expect, it } from 'vitest';
import {
  BROADCASTING_FEE_2026,
  PRIVATE_LICENSE_FEE_MATRIX_2026,
  TEST_STATION_FEE_EV_2026,
  TEST_STATION_FEE_ICE_2026,
  calculateLicenseFee2026,
} from '../licenseFee';

describe('2026 Israeli annual license fee calculator', () => {
  it('matches official April 2026 matrix for all 7 groups x 4 age tiers', () => {
    const sampleYears = [2025, 2022, 2018, 2015];
    for (let group = 1; group <= 7; group++) {
      const expectedRow = PRIVATE_LICENSE_FEE_MATRIX_2026[group];
      sampleYears.forEach((year, idx) => {
        const res = calculateLicenseFee2026({
          registrySource: 'activePrivate',
          modelYear: year,
          wltpPriceGroup: group,
          importerMsrp: null,
          fuelType: 'בנזין',
          engineCc: 1500,
          hasDisabledPermit: false,
          hadLeasingOrRental: false,
          referenceYear: 2026,
        });
        expect(res.baseFee).toBe(expectedRow[idx]);
        expect(res.broadcastingFee).toBe(BROADCASTING_FEE_2026);
        expect(res.totalAnnualFee).toBe(expectedRow[idx] + BROADCASTING_FEE_2026);
      });
    }
  });

  it('computes 2017 Octavia RS Group 6 fee as 2117 + 135 = 2252', () => {
    const res = calculateLicenseFee2026({
      registrySource: 'activePrivate',
      modelYear: 2017,
      wltpPriceGroup: 6,
      importerMsrp: 219990,
      fuelType: 'בנזין',
      engineCc: 1984,
      hasDisabledPermit: false,
      hadLeasingOrRental: false,
      referenceYear: 2026,
    });
    expect(res.ageBand).toBe('7-10');
    expect(res.baseFee).toBe(2117);
    expect(res.totalAnnualFee).toBe(2252);
    expect(res.testStationFee).toBe(TEST_STATION_FEE_ICE_2026);
  });

  it('marks EV test fee lower and no EV license fee exemption', () => {
    const res = calculateLicenseFee2026({
      registrySource: 'activePrivate',
      modelYear: 2024,
      wltpPriceGroup: 6,
      importerMsrp: null,
      fuelType: 'חשמל',
      engineCc: null,
      hasDisabledPermit: false,
      hadLeasingOrRental: false,
      referenceYear: 2026,
    });
    expect(res.isElectric).toBe(true);
    expect(res.testStationFee).toBe(TEST_STATION_FEE_EV_2026);
    expect(res.isExemptFromPhysicalTest).toBe(true);
    expect(res.totalAnnualFee).toBe(3764 + 135);
  });

  it('computes motorcycle tiers without broadcasting fee', () => {
    const m50 = calculateLicenseFee2026({
      registrySource: 'twoWheelers',
      modelYear: 2023,
      wltpPriceGroup: null,
      importerMsrp: null,
      fuelType: 'בנזין',
      engineCc: 50,
      hasDisabledPermit: false,
      hadLeasingOrRental: false,
    });
    const m125 = calculateLicenseFee2026({
      registrySource: 'twoWheelers',
      modelYear: 2023,
      wltpPriceGroup: null,
      importerMsrp: null,
      fuelType: 'בנזין',
      engineCc: 125,
      hasDisabledPermit: false,
      hadLeasingOrRental: false,
    });
    const m689 = calculateLicenseFee2026({
      registrySource: 'twoWheelers',
      modelYear: 2023,
      wltpPriceGroup: null,
      importerMsrp: null,
      fuelType: 'בנזין',
      engineCc: 689,
      hasDisabledPermit: false,
      hadLeasingOrRental: false,
    });
    expect(m50.totalAnnualFee).toBe(52);
    expect(m125.totalAnnualFee).toBe(194);
    expect(m689.totalAnnualFee).toBe(357);
  });

  it('estimates price group from MSRP when WLTP is missing', () => {
    const res = calculateLicenseFee2026({
      registrySource: 'activePrivate',
      modelYear: 2022,
      wltpPriceGroup: null,
      importerMsrp: 150000,
      fuelType: 'בנזין',
      engineCc: 1500,
      hasDisabledPermit: true,
      hadLeasingOrRental: false,
    });
    expect(res.priceGroup).toBe(3);
    expect(res.priceGroupSource).toBe('msrp_estimated');
    expect(res.hasDisabledPermitDiscount).toBe(true);
  });
});
