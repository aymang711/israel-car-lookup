import { describe, expect, it } from 'vitest';
import {
  analyzeMileage,
  analyzeOwnership,
  evaluateTestStatus,
} from '../insuranceProfile';

describe('ownership, mileage, and test expiry analysis', () => {
  it('excludes car dealer (סוחר) rows from counted private hands', () => {
    const records = [
      { mispar_rechev: 36181801, baalut_dt: 201712, baalut: 'חברה' },
      { mispar_rechev: 36181801, baalut_dt: 201805, baalut: 'פרטי' },
      { mispar_rechev: 36181801, baalut_dt: 202001, baalut: 'סוחר' },
      { mispar_rechev: 36181801, baalut_dt: 202001, baalut: 'פרטי' },
      { mispar_rechev: 36181801, baalut_dt: 202612, baalut: 'סוחר' },
    ];
    const summary = analyzeOwnership(records, 'סוחר');
    expect(summary.privateHands).toBe(3);
    expect(summary.dealerTransfers).toBe(2);
    expect(summary.hadCompany).toBe(true);
    expect(summary.currentlyDealer).toBe(true);
    expect(summary.hadRental).toBe(false);
  });

  it('flags leasing and rental history properly', () => {
    const summary = analyzeOwnership([
      { mispar_rechev: 1234567, baalut_dt: 202101, baalut: 'החכר' },
      { mispar_rechev: 1234567, baalut_dt: 202401, baalut: 'פרטי' },
    ]);
    expect(summary.hadLeasing).toBe(true);
    expect(summary.privateHands).toBe(2);
  });

  it('classifies low, normal, and high annual mileage', () => {
    const ref = new Date('2026-12-30T00:00:00Z');
    const normal = analyzeMileage(
      {
        mispar_rechev: 36181801,
        kilometer_test_aharon: 114529,
        rishum_rishon_dt: '2017-12-05',
        shnui_zeva_ind: 1,
      },
      2017,
      '2017-12',
      ref
    );
    expect(normal.classification).toBe('normal');
    expect(normal.hasColorChange).toBe(true);
    expect(normal.hasStructuralChange).toBe(true);

    const low = analyzeMileage(
      { mispar_rechev: 1, kilometer_test_aharon: 20000, rishum_rishon_dt: '2021-01-01' },
      2021,
      null,
      ref
    );
    expect(low.classification).toBe('low');

    const high = analyzeMileage(
      { mispar_rechev: 2, kilometer_test_aharon: 150000, rishum_rishon_dt: '2022-01-01' },
      2022,
      null,
      ref
    );
    expect(high.classification).toBe('high');
  });

  it('evaluates test validity states relative to reference date', () => {
    const ref = new Date('2026-12-30T00:00:00Z');
    expect(evaluateTestStatus({ mispar_rechev: 1, tokef_dt: '2026-12-04' }, ref).state).toBe('expired');
    expect(evaluateTestStatus({ mispar_rechev: 2, tokef_dt: '2027-01-15' }, ref).state).toBe('expiring_soon');
    expect(evaluateTestStatus({ mispar_rechev: 3, tokef_dt: '2028-02-01' }, ref).state).toBe('valid');
  });
});
