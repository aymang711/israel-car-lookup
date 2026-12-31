import { describe, expect, it } from 'vitest';
import type { VehicleReport } from '../../api/types';
import { evaluateBuyerConfidence } from '../buyerScore';
import { buildShareSummary, buildShareUrl, buildWhatsAppUrl } from '../shareReport';

function makeSampleReport(): VehicleReport {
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
  };
}

describe('shareReport helpers', () => {
  it('always builds a clean root ?plate= share URL', () => {
    expect(buildShareUrl('361-81-801', 'https://luchit-il.cloud.run/')).toBe(
      'https://luchit-il.cloud.run/?plate=36181801'
    );
    expect(buildShareUrl('36181801')).toBe('https://luchit-il.cloud.run/?plate=36181801');
  });

  it('generates Hebrew and English summaries including plate, score, recalls, and URL', () => {
    const report = makeSampleReport();
    const score = evaluateBuyerConfidence(report, 2026);
    const shareUrl = buildShareUrl(report.plateDigits, 'https://luchit-il.cloud.run');

    const he = buildShareSummary(report, score, 'he', shareUrl);
    expect(he).toContain('361-81-801');
    expect(he).toContain('סקודה אוקטביה');
    expect(he).toContain(`${score.score}/100`);
    expect(he).toContain('אין ריקול פתוח');
    expect(he).toContain(shareUrl);

    const en = buildShareSummary(report, score, 'en', shareUrl);
    expect(en).toContain('361-81-801');
    expect(en).toContain('Buyer Score: 100/100');
    expect(en).toContain('Recalls: None open');
    expect(en).toContain(shareUrl);
  });

  it('encodes WhatsApp wa.me deep link cleanly', () => {
    const url = buildWhatsAppUrl('בדיקה 361-81-801\nhttps://luchit-il.cloud.run/?plate=36181801');
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(url.replace('https://wa.me/?text=', ''))).toContain('361-81-801');
  });
});
