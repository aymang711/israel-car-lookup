import { Fingerprint } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Lang, Translations } from '../i18n/translations';
import { CopyButton } from './CopyButton';

interface VinSectionProps {
  report: VehicleReport;
  t: Translations;
  lang: Lang;
}

export function VinSection({ report, t, lang }: VinSectionProps) {
  const { decodedVin } = report;

  return (
    <section className="card" aria-labelledby="vin-heading">
      <div className="section-header">
        <h2 id="vin-heading" className="section-title">
          <Fingerprint size={20} aria-hidden="true" />
          <span>{t.sectionsVin}</span>
        </h2>
      </div>

      {!decodedVin ? (
        <p className="signal-sub">{t.vinMissing}</p>
      ) : (
        <>
          <div className="vin-strip">
            <div className="vin-segments" aria-label={`VIN ${decodedVin.vin}`}>
              <span className="vin-seg wmi" title={t.vinWmi}>{decodedVin.wmi}</span>
              <span className="vin-seg vds" title={t.vinVds}>{decodedVin.vds}</span>
              <span className="vin-seg vis" title={t.vinVis}>{decodedVin.vis}</span>
            </div>
            <CopyButton
              text={decodedVin.vin}
              ariaLabel={t.copyVin}
              copiedLabel={t.copied}
              failedLabel={t.copyFailed}
            />
          </div>

          <div className="specs-grid">
            <div className="spec-cell">
              <span className="spec-label">{t.vinRegion}</span>
              <span className="spec-value">{lang === 'he' ? decodedVin.regionHe : decodedVin.regionEn}</span>
            </div>
            <div className="spec-cell">
              <span className="spec-label">{t.vinCountry}</span>
              <span className="spec-value">
                {lang === 'he'
                  ? decodedVin.countryHe ?? decodedVin.countryEn ?? t.noData
                  : decodedVin.countryEn ?? t.noData}
              </span>
            </div>
            <div className="spec-cell">
              <span className="spec-label">{t.vinManufacturer}</span>
              <span className="spec-value">
                {lang === 'he'
                  ? decodedVin.manufacturerHe ?? decodedVin.manufacturerEn ?? t.noData
                  : decodedVin.manufacturerEn ?? t.noData}
              </span>
            </div>
            <div className="spec-cell">
              <span className="spec-label">{t.vinYear}</span>
              <span className="spec-value mono">{decodedVin.modelYear ?? t.noData}</span>
            </div>
            <div className="spec-cell">
              <span className="spec-label">{t.vinCheckDigit}</span>
              <span className="spec-value">
                {decodedVin.checkDigitValid === true
                  ? t.vinCheckValid
                  : decodedVin.checkDigitValid === false
                    ? t.vinCheckInvalid
                    : t.vinCheckNA}
              </span>
            </div>
          </div>

          <div className="meter-block">
            <strong style={{ display: 'block', marginBlockEnd: '0.5rem' }}>
              {t.vinNhtsaTitle}
            </strong>
            {decodedVin.nhtsa ? (
              <div className="specs-grid">
                {Object.entries(decodedVin.nhtsa).map(([key, val]) => (
                  <div key={key} className="spec-cell" style={{ background: 'var(--surface)' }}>
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{val}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="signal-sub">{t.vinNhtsaEmpty}</p>
            )}
          </div>
        </>
      )}
    </section>
  );
}
