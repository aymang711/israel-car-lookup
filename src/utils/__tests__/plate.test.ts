import { describe, expect, it } from 'vitest';
import {
  decodeTireLoad,
  decodeTireSpeed,
  formatCkanDate,
  formatPlate,
  formatYearMonth,
  isValidPlate,
  sanitizePlate,
} from '../plate';

describe('plate utilities', () => {
  it('sanitizes non-digits and clamps to 8 digits', () => {
    expect(sanitizePlate('361-81-801')).toBe('36181801');
    expect(sanitizePlate('12 345 67890')).toBe('12345678');
    expect(sanitizePlate('ab-123-45')).toBe('12345');
  });

  it('validates 5 to 8 digit Israeli plates', () => {
    expect(isValidPlate('1234')).toBe(false);
    expect(isValidPlate('12345')).toBe(true);
    expect(isValidPlate('1001160')).toBe(true);
    expect(isValidPlate('361-81-801')).toBe(true);
    expect(isValidPlate('abc')).toBe(false);
  });

  it('formats 5, 6, 7, and 8 digit plates properly', () => {
    expect(formatPlate('12345')).toBe('12-345');
    expect(formatPlate('123456')).toBe('123-456');
    expect(formatPlate('1001160')).toBe('10-011-60');
    expect(formatPlate(36181801)).toBe('361-81-801');
  });

  it('formats CKAN dates consistently', () => {
    expect(formatYearMonth(202202)).toBe('02/2022');
    expect(formatYearMonth('2017-12')).toBe('12/2017');
    expect(formatYearMonth('2016-2')).toBe('02/2016');
    expect(formatCkanDate(20230419)).toBe('19/04/2023');
    expect(formatCkanDate('2025-12-08')).toBe('08/12/2025');
  });

  it('decodes tire load and speed indices', () => {
    expect(decodeTireSpeed('H')).toBe(210);
    expect(decodeTireSpeed('y')).toBe(300);
    expect(decodeTireLoad(88)).toBe(560);
    expect(decodeTireLoad(91)).toBe(615);
  });
});
