import { Gauge } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import { translateGovValue } from '../i18n/translations';
import type { Lang, Translations } from '../i18n/translations';
import { decodeTireLoad, decodeTireSpeed, formatYearMonth } from '../utils/plate';

interface SpecsSectionProps {
  report: VehicleReport;
  t: Translations;
  lang: Lang;
}

const POLLUTION_COLORS = [
  '#15803d', '#16a34a', '#22c55e', '#4ade80', '#84cc16',
  '#a3e635', '#eab308', '#facc15', '#f59e0b', '#fb923c',
  '#f97316', '#ea580c', '#ef4444', '#dc2626', '#991b1b',
];

export function SpecsSection({ report, t, lang }: SpecsSectionProps) {
  const { vehicle, wltp, tireAndTow, fleetStats } = report;

  const frontSize = vehicle.zmig_kidmi || vehicle.mida_zmig_kidmi || null;
  const rearSize = vehicle.zmig_ahori || vehicle.mida_zmig_ahori || null;
  const fLoad = tireAndTow?.kod_omes_tzmig_kidmi ?? vehicle.kod_omes_zmig_kidmi ?? null;
  const rLoad = tireAndTow?.kod_omes_tzmig_ahori ?? vehicle.kod_omes_zmig_ahori ?? null;
  const fSpeed = tireAndTow?.kod_mehirut_tzmig_kidmi ?? vehicle.kod_mehirut_zmig_kidmi ?? null;
  const rSpeed = tireAndTow?.kod_mehirut_tzmig_ahori ?? vehicle.kod_mehirut_zmig_ahori ?? null;

  const formatTire = (size: string | null, load: number | null, speed: string | null) => {
    if (!size) return null;
    const extras: string[] = [];
    if (load) {
      const kg = decodeTireLoad(load);
      extras.push(kg ? `${load} (${kg} kg)` : String(load));
    }
    if (speed) {
      const kmh = decodeTireSpeed(speed);
      extras.push(kmh ? `${speed} (${kmh} km/h)` : speed);
    }
    return extras.length ? `${size} · ${extras.join(' ')}` : size;
  };

  const displacement = wltp?.nefah_manoa ?? vehicle.nefach_manoa ?? null;
  const horsepower = wltp?.koah_sus ?? vehicle.hespek ?? null;
  const weight = wltp?.mishkal_kolel ?? vehicle.mishkal_kolel ?? null;
  const seats = wltp?.mispar_moshavim ?? vehicle.mispar_mekomot ?? null;
  const pollutionGroup = wltp?.kvutzat_zihum ?? vehicle.kvutzat_zihum ?? null;
  const towHitch = tireAndTow?.grira_nm ?? vehicle.grira_nm ?? null;

  const items: { label: string; value: string | number | null | undefined; mono?: boolean }[] = [
    { label: t.specMakeModel, value: [vehicle.tozeret_nm, vehicle.kinuy_mishari || vehicle.degem_nm].filter(Boolean).join(' ') },
    { label: t.specTrim, value: vehicle.ramat_gimur || wltp?.ramat_gimur },
    { label: t.specYear, value: vehicle.shnat_yitzur },
    { label: t.specFirstOnRoad, value: vehicle.moed_aliya_lakvish ? formatYearMonth(vehicle.moed_aliya_lakvish) : null, mono: true },
    { label: t.specOrigin, value: wltp?.tozeret_eretz_nm || vehicle.tozeret_eretz_nm },
    { label: t.specFuel, value: translateGovValue(vehicle.sug_delek_nm || wltp?.delek_nm, lang) },
    { label: t.specDriveTech, value: wltp?.technologiat_hanaa_nm ? translateGovValue(wltp.technologiat_hanaa_nm, lang) : null },
    { label: t.specBodyType, value: wltp?.merkav ? translateGovValue(wltp.merkav, lang) : vehicle.sug_rechev_nm },
    { label: t.specDoorsSeats, value: wltp?.mispar_dlatot || seats ? `${wltp?.mispar_dlatot ?? '—'} / ${seats ?? '—'}` : null },
    { label: t.specEngine, value: displacement ? `${displacement.toLocaleString('en-US')} cc` : null, mono: true },
    { label: t.specEngineCode, value: vehicle.degem_manoa, mono: true },
    { label: t.specHorsepower, value: horsepower ? `${horsepower} hp` : null, mono: true },
    { label: t.specTransmission, value: wltp?.automatic_ind === 1 ? translateGovValue('אוטומטי', lang) : wltp?.automatic_ind === 0 ? translateGovValue('ידני', lang) : null },
    { label: t.specDrivetrain, value: wltp?.hanaa_nm ? translateGovValue(wltp.hanaa_nm, lang) : vehicle.hanaa_nm ? translateGovValue(vehicle.hanaa_nm, lang) : null },
    { label: t.specWeight, value: weight ? `${weight.toLocaleString('en-US')} kg` : null, mono: true },
    { label: t.specHeight, value: wltp?.gova && wltp.gova > 0 ? `${wltp.gova} cm` : null, mono: true },
    { label: t.specEmissionStd, value: wltp?.sug_tkina_nm ? translateGovValue(wltp.sug_tkina_nm, lang) : vehicle.tkina_EU },
    { label: t.specCatalyst, value: wltp?.sug_mamir_nm },
    { label: t.specTowingBraked, value: wltp?.kosher_grira_im_blamim ? `${wltp.kosher_grira_im_blamim.toLocaleString('en-US')} kg` : null, mono: true },
    { label: t.specTowingUnbraked, value: wltp?.kosher_grira_bli_blamim ? `${wltp.kosher_grira_bli_blamim.toLocaleString('en-US')} kg` : null, mono: true },
    { label: t.specTowHitch, value: towHitch ? translateGovValue(towHitch, lang) : null },
    { label: t.specFrontTire, value: formatTire(frontSize, fLoad, fSpeed), mono: true },
    { label: t.specRearTire, value: formatTire(rearSize, rLoad, rSpeed), mono: true },
  ].filter((item) => item.value !== null && item.value !== undefined && item.value !== '');

  return (
    <section className="card" aria-labelledby="specs-heading">
      <div className="section-header">
        <h2 id="specs-heading" className="section-title">
          <Gauge size={20} aria-hidden="true" />
          <span>{t.sectionsSpecs}</span>
        </h2>
        {wltp?.CO2_WLTP !== null && wltp?.CO2_WLTP !== undefined && (
          <span className="badge info mono">
            {wltp.CO2_WLTP} g/km CO₂
          </span>
        )}
      </div>

      <div className="specs-grid">
        {items.map((item) => (
          <div key={item.label} className="spec-cell">
            <span className="spec-label">{item.label}</span>
            <span className={`spec-value ${item.mono ? 'mono' : ''}`}>{item.value}</span>
          </div>
        ))}
      </div>

      {pollutionGroup !== null && pollutionGroup >= 1 && pollutionGroup <= 15 && (
        <div className="meter-block">
          <div className="meter-header">
            <strong>{t.specPollutionGroup}: {pollutionGroup} / 15</strong>
            <span className="signal-sub">
              {wltp?.madad_yarok !== null && wltp?.madad_yarok !== undefined
                ? `${t.specGreenIndex}: ${wltp.madad_yarok}`
                : ''}
              {wltp?.CO2_WLTP !== null && wltp?.CO2_WLTP !== undefined
                ? ` · ${t.specCo2}: ${wltp.CO2_WLTP} g/km`
                : ''}
            </span>
          </div>
          <div className="pollution-bar" role="img" aria-label={`${t.specPollutionGroup} ${pollutionGroup} / 15`}>
            {POLLUTION_COLORS.map((color, idx) => (
              <span
                key={color}
                className={`pollution-seg ${idx + 1 === pollutionGroup ? 'active' : ''}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      )}

      {fleetStats && (
        <div className="fleet-row" aria-label={t.specFleetTitle}>
          <div className="spec-cell">
            <span className="spec-label">{t.specFleetYearActive}</span>
            <span className="spec-value mono">
              {fleetStats.yearActive !== null ? fleetStats.yearActive.toLocaleString('en-US') : '—'}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-label">{t.specFleetYearInactive}</span>
            <span className="spec-value mono">
              {fleetStats.yearInactive !== null ? fleetStats.yearInactive.toLocaleString('en-US') : '—'}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-label">{t.specFleetAllActive}</span>
            <span className="spec-value mono">
              {fleetStats.allYearsActive !== null ? fleetStats.allYearsActive.toLocaleString('en-US') : '—'}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
