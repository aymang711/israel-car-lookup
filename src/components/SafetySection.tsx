import { Shield, CheckCircle2, MinusCircle } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Translations } from '../i18n/translations';

interface SafetySectionProps {
  report: VehicleReport;
  t: Translations;
}

export function SafetySection({ report, t }: SafetySectionProps) {
  const { wltp, vehicle, safetyRetrofit } = report;
  const safetyTier = wltp?.ramat_eivzur_betihuty ?? vehicle.ramat_eivzur_betihuty ?? null;
  const safetyScore = wltp?.nikud_betihut ?? null;
  const airbags = wltp?.mispar_kariot_avir ?? null;

  const features: { label: string; active: boolean }[] = wltp
    ? [
        { label: t.featureLabels.abs, active: wltp.abs_ind === 1 },
        { label: t.featureLabels.esp, active: wltp.bakarat_yatzivut_ind === 1 },
        { label: t.featureLabels.laneAssist, active: wltp.bakarat_stiya_menativ_ind === 1 },
        { label: t.featureLabels.activeLaneKeep, active: wltp.bakarat_stiya_activ_s === 1 },
        { label: t.featureLabels.forwardCollision, active: wltp.nitur_merhak_milfanim_ind === 1 },
        { label: t.featureLabels.blindSpot, active: wltp.zihuy_beshetah_nistar_ind === 1 },
        { label: t.featureLabels.sideCollisionAvoid, active: wltp.hitnagshut_cad_shetah_met === 1 },
        { label: t.featureLabels.adaptiveCruise, active: wltp.bakarat_shyut_adaptivit_ind === 1 },
        { label: t.featureLabels.pedestrianDetect, active: wltp.zihuy_holchey_regel_ind === 1 },
        { label: t.featureLabels.cyclistDetect, active: wltp.zihuy_rechev_do_galgali === 1 },
        { label: t.featureLabels.aebVru, active: wltp.blimat_hirum_lifnei_holhei_regel_ofanaim === 1 },
        { label: t.featureLabels.brakeAssist, active: wltp.maarechet_ezer_labalam_ind === 1 },
        { label: t.featureLabels.reverseCamera, active: wltp.matzlemat_reverse_ind === 1 },
        { label: t.featureLabels.reverseAutoBrake, active: wltp.blima_otomatit_nesia_leahor === 1 },
        { label: t.featureLabels.tpms, active: wltp.hayshaney_lahatz_avir_batzmigim_ind === 1 },
        { label: t.featureLabels.seatbeltReminders, active: wltp.hayshaney_hagorot_ind === 1 },
        { label: t.featureLabels.autoHeadlights, active: wltp.teura_automatit_benesiya_kadima_ind === 1 },
        { label: t.featureLabels.autoHighBeam, active: wltp.shlita_automatit_beorot_gvohim_ind === 1 },
        { label: t.featureLabels.trafficSigns, active: wltp.zihuy_tamrurey_tnua_ind === 1 },
        { label: t.featureLabels.isaSpeed, active: wltp.bakarat_mehirut_isa === 1 },
        { label: t.featureLabels.ac, active: wltp.mazgan_ind === 1 },
        { label: t.featureLabels.powerSteering, active: wltp.hege_koah_ind === 1 },
        { label: t.featureLabels.sunroof, active: wltp.halon_bagg_ind === 1 },
        { label: t.featureLabels.alloyWheels, active: wltp.galgaley_sagsoget_kala_ind === 1 },
      ]
    : [];

  const activeCount = features.filter((f) => f.active).length;

  return (
    <section className="card" aria-labelledby="safety-heading">
      <div className="section-header">
        <h2 id="safety-heading" className="section-title">
          <Shield size={20} aria-hidden="true" />
          <span>{t.sectionsSafety}</span>
        </h2>
        {safetyTier !== null && (
          <span className={`badge ${safetyTier >= 6 ? 'ok' : safetyTier >= 3 ? 'warn' : 'danger'}`}>
            {t.safetyTierLabel}: {safetyTier} / 8
          </span>
        )}
      </div>

      <div className="specs-grid">
        <div className="spec-cell">
          <span className="spec-label">{t.safetyTierLabel}</span>
          <span className="spec-value">{safetyTier !== null ? `${safetyTier} / 8` : t.noData}</span>
        </div>
        <div className="spec-cell">
          <span className="spec-label">{t.safetyScoreLabel}</span>
          <span className="spec-value">{safetyScore !== null ? safetyScore : t.noData}</span>
        </div>
        <div className="spec-cell">
          <span className="spec-label">{t.safetyAirbags}</span>
          <span className="spec-value">{airbags !== null ? airbags : t.noData}</span>
        </div>
        <div className="spec-cell">
          <span className="spec-label">{t.safetyRetrofitTitle}</span>
          <span className="spec-value">{safetyRetrofit ? t.safetyRetrofitYes : t.safetyRetrofitNo}</span>
        </div>
      </div>

      {safetyTier !== null && (
        <div className="meter-block">
          <div className="meter-header">
            <strong>{t.safetyTierLabel}: {safetyTier} / 8</strong>
            <span className="signal-sub">
              {wltp ? `${activeCount} / ${features.length} ${t.safetyAdasActive}` : ''}
            </span>
          </div>
          <div className="safety-bar" role="img" aria-label={`${t.safetyTierLabel} ${safetyTier} / 8`}>
            {Array.from({ length: 8 }, (_, idx) => {
              const filled = idx < safetyTier;
              const levelClass = safetyTier >= 6 ? '' : safetyTier >= 3 ? 'mid' : 'low';
              return <span key={idx} className={`safety-seg ${filled ? `filled ${levelClass}` : ''}`} />;
            })}
          </div>
        </div>
      )}

      {features.length > 0 && (
        <details className="disclosure" open>
          <summary>
            {t.safetyAdasToggle} ({activeCount}/{features.length})
          </summary>
          <div className="disclosure-body">
            <div className="adas-grid">
              {features.map((feat) => (
                <div key={feat.label} className={`adas-item ${feat.active ? 'yes' : 'no'}`}>
                  {feat.active ? (
                    <CheckCircle2 size={16} aria-hidden="true" />
                  ) : (
                    <MinusCircle size={16} aria-hidden="true" />
                  )}
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </details>
      )}
    </section>
  );
}
