import { describe, expect, it } from 'vitest';
import type { VehicleReport } from '../../api/types';
import { evaluateBuyerConfidence } from '../buyerScore';

function makeBaseReport(overrides: Partial<VehicleReport> = {}): VehicleReport {
  return {
    plateDigits: '36181801',
    plateFormatted: '361-81-801',
    registrySource: 'activePrivate',
    isActive: true,
    isScrapped: false,
    fetchedAt: '2026-12-31T12:00:00Z',
    vehicle: {
      mispar_rechev: 36181801,
      tozeret_nm: 'סקודה',
      kinuy_mishari: 'אוקטביה',
      shnat_yitzur: 2021,
      ramat_eivzur_betihuty: 7,
      baalut: 'פרטי',
    },
    vin: null,
    decodedVin: null,
    tireAndTow: null,
    wltp: null,
    importerPrice: null,
    fleetStats: null,
    historyMileage: null,
    mileageAnalysis: {
      lastKm: 65000,
      avgKmPerYear: 13000,
      classification: 'normal',
      hasStructuralChange: false,
      hasLpgConversion: false,
      hasColorChange: false,
      hasTireSizeChange: false,
      firstRegistrationDate: '2021-06-01',
      originality: 'פרטי',
      engineNumber: null,
    },
    ownership: {
      records: [],
      privateHands: 2,
      dealerTransfers: 0,
      hadLeasing: false,
      hadRental: false,
      hadCompany: false,
      currentlyDealer: false,
      firstOwnerType: 'פרטי',
    },
    disabledPermit: null,
    recalls: [],
    safetyRetrofit: null,
    emissionFilter: null,
    testStatus: {
      lastTestDate: '2026-06-01',
      validUntilDate: '2027-06-01',
      daysRemaining: 152,
      state: 'valid',
    },
    licenseFee: {
      vehicleKind: 'private',
      priceGroup: 3,
      priceGroupSource: 'wltp',
      ageBand: '4-6',
      baseFee: 1600,
      broadcastingFee: 135,
      totalAnnualFee: 1735,
      testStationFee: 96,
      isElectric: false,
      isExemptFromPhysicalTest: false,
      requiresBrakeCert: false,
      requiresSemiAnnualTest: false,
      hasDisabledPermitDiscount: false,
      disabledPermitFee: 28,
    },
    insuranceProfile: {
      safetyDiscountTier: 'high',
      valueTier: 'midrange',
      coverageHintHe: '',
      coverageHintEn: '',
      factors: [],
    },
    sources: [],
    ...overrides,
  };
}

describe('evaluateBuyerConfidence', () => {
  it('scores a clean active private vehicle at 100 with good verdict', () => {
    const result = evaluateBuyerConfidence(makeBaseReport(), 2026);
    expect(result.score).toBe(100);
    expect(result.verdict).toBe('good');
    expect(result.redFlags).toHaveLength(0);
    expect(result.warnings).toHaveLength(0);
    expect(result.positives.length).toBeGreaterThanOrEqual(4);
  });

  it('caps a vehicle with 1 open recall to caution even when score is 80', () => {
    const report = makeBaseReport({
      recalls: [
        {
          recallId: 12345,
          openDate: '2025-01-01',
          type: 'בטיחותי',
          category: 'כרית אוויר',
          description: 'החלפת מכלול',
          repairMethod: 'החלפה',
          importerName: 'יבואן',
          importerPhone: '03-1234567',
          importerWebsite: null,
        },
      ],
    });

    const result = evaluateBuyerConfidence(report, 2026);
    expect(result.score).toBe(80);
    expect(result.redFlags).toHaveLength(1);
    expect(result.verdict).toBe('caution');
  });

  it('marks scrapped vehicle as risk with score <= 40', () => {
    const report = makeBaseReport({ isScrapped: true, isActive: false });
    const result = evaluateBuyerConfidence(report, 2026);
    expect(result.score).toBeLessThanOrEqual(40);
    expect(result.verdict).toBe('risk');
    expect(result.redFlags.some((f) => f.id === 'scrapped')).toBe(true);
  });

  it('applies leasing, very high mileage, and expired test deductions cleanly', () => {
    const report = makeBaseReport({
      ownership: {
        records: [],
        privateHands: 2,
        dealerTransfers: 0,
        hadLeasing: true,
        hadRental: false,
        hadCompany: false,
        currentlyDealer: false,
        firstOwnerType: 'החכר',
      },
      mileageAnalysis: {
        lastKm: 150000,
        avgKmPerYear: 30000,
        classification: 'high',
        hasStructuralChange: false,
        hasLpgConversion: false,
        hasColorChange: false,
        hasTireSizeChange: false,
        firstRegistrationDate: '2021-01-01',
        originality: 'החכר',
        engineNumber: null,
      },
      testStatus: {
        lastTestDate: '2024-06-01',
        validUntilDate: '2025-06-01',
        daysRemaining: -200,
        state: 'expired',
      },
    });

    const result = evaluateBuyerConfidence(report, 2026);
    // 100 - 25 (expired test) - 10 (leasing) - 18 (very high mileage) = 47
    expect(result.score).toBe(47);
    expect(result.verdict).toBe('risk');
    expect(result.redFlags.length).toBe(2);
    expect(result.warnings.some((w) => w.id === 'ownership-leasing')).toBe(true);
  });

  it('logs dealer transfer as an info note without penalizing score', () => {
    const report = makeBaseReport({
      ownership: {
        records: [],
        privateHands: 2,
        dealerTransfers: 1,
        hadLeasing: false,
        hadRental: false,
        hadCompany: false,
        currentlyDealer: true,
        firstOwnerType: 'פרטי',
      },
    });

    const result = evaluateBuyerConfidence(report, 2026);
    expect(result.score).toBe(100);
    expect(result.verdict).toBe('good');
    expect(result.notes.some((n) => n.id === 'dealer-note')).toBe(true);
  });
});
