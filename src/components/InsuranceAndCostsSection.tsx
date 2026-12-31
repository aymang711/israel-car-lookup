import { useState } from 'react';
import { Banknote, Check, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Lang, Translations } from '../i18n/translations';
import { formatCurrency, formatCurrencyExact } from '../utils/plate';
import { PRICE_GROUP_RANGES_2026 } from '../utils/licenseFee';
import { copyTextWithFallback } from './CopyButton';

interface InsuranceAndCostsSectionProps {
  report: VehicleReport;
  t: Translations;
  lang: Lang;
}

const VERIFICATION_LINKS = [
  {
    id: 'cma',
    url: 'https://car.cma.gov.il/',
    titleHe: 'מחשבון ביטוח חובה (רשות שוק ההון)',
    titleEn: 'CMA Mandatory Insurance Calculator',
    descHe: 'השוואת תעריפי ביטוח חובה רשמיים ומפוקחים בכל חברות הביטוח בישראל.',
    descEn: 'Compare official regulated Bituach Hova tariffs across all Israeli insurers.',
  },
  {
    id: 'harbituach',
    url: 'https://harb.cma.gov.il/',
    titleHe: 'הר הביטוח (משרד האוצר)',
    titleEn: 'Har HaBituach (MoF Insurance Hub)',
    descHe: 'צפייה בכל הפוליסות הפעילות על שמכם ואיתור כפל ביטוח (דורש הזדהות בעלים).',
    descEn: 'View active policies registered under your ID and spot duplicate coverage.',
  },
  {
    id: 'infocar',
    url: 'https://infocar.co.il/',
    titleHe: 'מרכז הסליקה (INFOCAR)',
    titleEn: 'INFOCAR Claims History',
    descHe: 'בדיקת היסטוריית תביעות ביטוח ותאונות של רכב ספציפי (בתשלום סמלי).',
    descEn: 'Official insurers’ clearing center for specific-vehicle claims history (small fee).',
  },
  {
    id: 'police',
    url: 'https://www.gov.il/he/service/licence_plate_stolen_vehicle_identification',
    titleHe: 'בדיקת רכב גנוב (משטרת ישראל)',
    titleEn: 'Israel Police Stolen Vehicle Check',
    descHe: 'אימות חי מול מאגר המשטרה האם הרכב דווח כגנוב.',
    descEn: 'Check live against Israel Police records if the plate was reported stolen.',
  },
  {
    id: 'liens',
    url: 'https://www.gov.il/he/service/pawn_perusal',
    titleHe: 'רשם המשכונות (משרד המשפטים)',
    titleEn: 'Liens & Pledges Registry',
    descHe: 'בדיקת משכונים ושעבודים על רכב לפני קנייה (בחרו "עיון במשכון" ← הזדהות לאומית ← חיפוש לפי מספר רכב).',
    descEn: 'Official vehicle pledges/liens check before buying (choose "Pledge Perusal" → National ID login → search by license plate).',
  },
];

export function InsuranceAndCostsSection({ report, t, lang }: InsuranceAndCostsSectionProps) {
  const { licenseFee, insuranceProfile, importerPrice, plateDigits } = report;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopyAndOpen(id: string, url: string) {
    await copyTextWithFallback(plateDigits);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2500);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const safetyDiscountLabel =
    insuranceProfile.safetyDiscountTier === 'high'
      ? t.discountHigh
      : insuranceProfile.safetyDiscountTier === 'medium'
        ? t.discountMedium
        : insuranceProfile.safetyDiscountTier === 'basic'
          ? t.discountBasic
          : t.discountUnknown;

  const valueTierLabel =
    insuranceProfile.valueTier === 'economy'
      ? t.tierEconomy
      : insuranceProfile.valueTier === 'midrange'
        ? t.tierMidrange
        : insuranceProfile.valueTier === 'premium'
          ? t.tierPremium
          : insuranceProfile.valueTier === 'luxury'
            ? t.tierLuxury
            : t.tierUnknown;

  const groupRange = licenseFee.priceGroup ? PRICE_GROUP_RANGES_2026[licenseFee.priceGroup] : null;

  return (
    <section className="card" aria-labelledby="insurance-heading">
      <div className="section-header">
        <h2 id="insurance-heading" className="section-title">
          <Banknote size={20} aria-hidden="true" />
          <span>{t.sectionsInsurance}</span>
        </h2>
      </div>

      <div className="split-grid">
        {/* 2026 Annual License Fee Card */}
        <div className="meter-block" style={{ marginBlockStart: 0 }}>
          <div className="meter-header">
            <strong>{t.feeCardTitle}</strong>
            <span className="badge info">2026–2027</span>
          </div>
          <p className="signal-sub" style={{ marginBlockEnd: '0.75rem' }}>
            {t.feeEffectiveNote}
          </p>

          {licenseFee.totalAnnualFee !== null && (
            <div className="fee-total-box">
              <span style={{ fontWeight: 700 }}>{t.feeTotalAnnual}</span>
              <span className="fee-total-value">{formatCurrency(licenseFee.totalAnnualFee)}</span>
            </div>
          )}

          <div className="kv-list">
            {licenseFee.priceGroup !== null && (
              <div className="kv-row">
                <span className="kv-label">{t.feePriceGroup}</span>
                <span className="kv-val">
                  {licenseFee.priceGroupSource === 'msrp_estimated'
                    ? t.feePriceGroupEstimated.replace('{g}', String(licenseFee.priceGroup))
                    : t.feeGroupBracket.replace('{g}', String(licenseFee.priceGroup))}
                  {groupRange && (
                    <span className="signal-sub" style={{ display: 'block', fontWeight: 500 }}>
                      {groupRange.max
                        ? `${formatCurrency(groupRange.min)} – ${formatCurrency(groupRange.max)}`
                        : `> ${formatCurrency(groupRange.min)}`}
                    </span>
                  )}
                </span>
              </div>
            )}

            {licenseFee.ageBand && (
              <div className="kv-row">
                <span className="kv-label">{t.feeAgeBand}</span>
                <span className="kv-val mono">{licenseFee.ageBand} yrs</span>
              </div>
            )}

            {licenseFee.baseFee !== null && (
              <div className="kv-row">
                <span className="kv-label">{t.feeBase}</span>
                <span className="kv-val mono">{formatCurrency(licenseFee.baseFee)}</span>
              </div>
            )}

            {licenseFee.broadcastingFee > 0 && licenseFee.baseFee !== null && (
              <div className="kv-row">
                <span className="kv-label">{t.feeRadio}</span>
                <span className="kv-val mono">{formatCurrency(licenseFee.broadcastingFee)}</span>
              </div>
            )}

            {licenseFee.testStationFee !== null && (
              <div className="kv-row">
                <span className="kv-label">{t.feeTestStation}</span>
                <span className="kv-val mono">{formatCurrencyExact(licenseFee.testStationFee)}</span>
              </div>
            )}

            {importerPrice?.mehir ? (
              <div className="kv-row">
                <span className="kv-label">{t.feeMsrpLabel}</span>
                <span className="kv-val mono">{formatCurrency(importerPrice.mehir)}</span>
              </div>
            ) : null}

            {importerPrice?.shem_yevuan && (
              <div className="kv-row">
                <span className="kv-label">{t.feeImporterLabel}</span>
                <span className="kv-val">{importerPrice.shem_yevuan}</span>
              </div>
            )}
          </div>

          <ul className="note-list">
            {licenseFee.vehicleKind === 'motorcycle' && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeMotorcycleNote}</span>
              </li>
            )}
            {licenseFee.vehicleKind === 'heavy' && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeHeavyNote}</span>
              </li>
            )}
            {licenseFee.isElectric && licenseFee.vehicleKind !== 'motorcycle' && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeEvNote}</span>
              </li>
            )}
            {licenseFee.isExemptFromPhysicalTest && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeTestExempt}</span>
              </li>
            )}
            {licenseFee.requiresBrakeCert && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeBrakeCert}</span>
              </li>
            )}
            {licenseFee.requiresSemiAnnualTest && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>{t.feeSemiAnnual}</span>
              </li>
            )}
            {licenseFee.hasDisabledPermitDiscount && (
              <li className="note-item">
                <Info size={15} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>
                  {t.feeDisabledDiscount.replace('{fee}', String(licenseFee.disabledPermitFee))}
                </span>
              </li>
            )}
          </ul>
        </div>

        {/* Insurance Risk & Discount Profile Card */}
        <div className="meter-block" style={{ marginBlockStart: 0 }}>
          <div className="meter-header">
            <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} aria-hidden="true" />
              {t.insuranceCardTitle}
            </strong>
          </div>

          <div className="specs-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
            <div className="spec-cell" style={{ background: 'var(--surface)' }}>
              <span className="spec-label">{t.insuranceSafetyTier}</span>
              <span className="spec-value">{safetyDiscountLabel}</span>
            </div>
            <div className="spec-cell" style={{ background: 'var(--surface)' }}>
              <span className="spec-label">{t.insuranceValueTier}</span>
              <span className="spec-value">{valueTierLabel}</span>
            </div>
          </div>

          <div className="factor-list">
            {insuranceProfile.factors.map((f) => (
              <div key={f.id} className={`factor-item ${f.severity}`}>
                <span className="factor-title">{lang === 'he' ? f.titleHe : f.titleEn}</span>
                <span className="factor-desc">{lang === 'he' ? f.detailHe : f.detailEn}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBlockStart: '0.9rem' }}>
            <strong style={{ fontSize: '0.88rem' }}>{t.insuranceCoverageTitle}</strong>
            <p className="signal-sub" style={{ marginBlockStart: '0.2rem' }}>
              {lang === 'he' ? insuranceProfile.coverageHintHe : insuranceProfile.coverageHintEn}
            </p>
          </div>
        </div>
      </div>

      {/* Israeli Insurance Types Explainer */}
      <div className="insurance-types-grid" aria-label={t.insuranceTypesTitle}>
        <div className="insurance-type-card">
          <h3>{t.insuranceHova}</h3>
          <p>{t.insuranceHovaDesc}</p>
        </div>
        <div className="insurance-type-card">
          <h3>{t.insuranceMakif}</h3>
          <p>{t.insuranceMakifDesc}</p>
        </div>
        <div className="insurance-type-card">
          <h3>{t.insuranceTzadG}</h3>
          <p>{t.insuranceTzadGDesc}</p>
        </div>
      </div>

      {/* Official Verification Hub */}
      <div id="insurance-hub" className="hub-box">
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBlockEnd: '0.625rem' }}>
          {t.hubTitle}
        </h3>
        <p className="hub-transparency">{t.hubTransparency}</p>
        <div className="hub-grid">
          {VERIFICATION_LINKS.map((link) => (
            <div key={link.id} className="hub-card">
              <div>
                <h3>{lang === 'he' ? link.titleHe : link.titleEn}</h3>
                <p>{lang === 'he' ? link.descHe : link.descEn}</p>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleCopyAndOpen(link.id, link.url)}
              >
                {copiedId === link.id ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>{t.hubCopyAndOpen}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
