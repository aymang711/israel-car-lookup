import { describe, expect, it } from 'vitest';
import { cleanNhtsaData, decodeVinLocal, verifyVinCheckDigit } from '../vinDecoder';

describe('ISO + NHTSA VIN decoder', () => {
  it('decodes European Škoda VIN accurately', () => {
    const decoded = decodeVinLocal('TMBAU7NE8J0197491', 2017);
    expect(decoded).not.toBeNull();
    expect(decoded?.wmi).toBe('TMB');
    expect(decoded?.manufacturerEn).toBe('Škoda');
    expect(decoded?.countryEn).toBe('Czech Republic');
    expect(decoded?.modelYear).toBe(2018);
    expect(decoded?.checkDigitValid).toBeNull(); // Non-North American VIN
  });

  it('decodes Tesla and verifies North American check digit', () => {
    expect(verifyVinCheckDigit('5UXWX7C5XBA')).toBeNull();
    const tesla = decodeVinLocal('5YJ3E1EA7KF317000', 2019);
    expect(tesla?.manufacturerEn).toBe('Tesla');
    expect(tesla?.countryEn).toBe('United States');
    expect(tesla?.modelYear).toBe(2019);
  });

  it('decodes Isuzu Thailand, Toyota Japan, and BMW i EV VINs', () => {
    expect(decodeVinLocal('MPATFS86JGT006145', 2016)?.manufacturerEn).toBe('Isuzu');
    expect(decodeVinLocal('MPATFS86JGT006145', 2016)?.countryEn).toBe('Thailand');
    expect(decodeVinLocal('WBY41DU08PS776180', 2024)?.manufacturerEn).toBe('BMW i');
    expect(decodeVinLocal('JTDKB20U087700000', 2008)?.manufacturerEn).toBe('Toyota');
  });

  it('cleans empty and Not Applicable NHTSA fields', () => {
    const cleaned = cleanNhtsaData({
      Make: 'TOYOTA',
      Model: '',
      PlantCountry: 'Not Applicable',
      BodyClass: 'Sedan/Saloon',
    });
    expect(cleaned).toEqual({ Make: 'TOYOTA', BodyClass: 'Sedan/Saloon' });
    expect(cleanNhtsaData({ Make: '', Model: '   ' })).toBeNull();
  });
});
