import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import { translateGovValue } from '../i18n/translations';
import type { Lang, Translations } from '../i18n/translations';
import { formatCkanDate, formatCurrency } from '../utils/plate';

interface CompareModalProps {
  open: boolean;
  pinned: VehicleReport[];
  t: Translations;
  lang: Lang;
  onClose: () => void;
  onRemove: (plateDigits: string) => void;
  onClear: () => void;
}

export function CompareModal({
  open,
  pinned,
  t,
  lang,
  onClose,
  onRemove,
  onClear,
}: CompareModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onClose();
    }
  }

  const rows: { label: string; mono?: boolean; render: (r: VehicleReport) => string }[] = [
    {
      label: t.specMakeModel,
      render: (r) => [r.vehicle.tozeret_nm, r.vehicle.kinuy_mishari || r.vehicle.degem_nm].filter(Boolean).join(' ') || '—',
    },
    { label: t.specYear, mono: true, render: (r) => String(r.vehicle.shnat_yitzur ?? '—') },
    { label: t.specTrim, render: (r) => r.vehicle.ramat_gimur || '—' },
    { label: t.specFuel, render: (r) => translateGovValue(r.vehicle.sug_delek_nm, lang) },
    {
      label: t.specHorsepower,
      mono: true,
      render: (r) => {
        const hp = r.wltp?.koah_sus ?? r.vehicle.hespek;
        return hp ? `${hp} hp` : '—';
      },
    },
    {
      label: t.feePriceGroup,
      render: (r) => (r.licenseFee.priceGroup ? t.feeGroupBracket.replace('{g}', String(r.licenseFee.priceGroup)) : '—'),
    },
    { label: t.feeMsrpLabel, mono: true, render: (r) => formatCurrency(r.importerPrice?.mehir) },
    { label: t.feeTotalAnnual, mono: true, render: (r) => formatCurrency(r.licenseFee.totalAnnualFee) },
    {
      label: t.safetyTierLabel,
      mono: true,
      render: (r) => {
        const tier = r.wltp?.ramat_eivzur_betihuty ?? r.vehicle.ramat_eivzur_betihuty;
        return tier !== null && tier !== undefined ? `${tier} / 8` : '—';
      },
    },
    {
      label: t.signalHands,
      render: (r) => (r.ownership.privateHands > 0 ? t.handCountValue.replace('{n}', String(r.ownership.privateHands)) : '—'),
    },
    {
      label: t.signalOdometer,
      mono: true,
      render: (r) => (r.mileageAnalysis.lastKm !== null ? `${r.mileageAnalysis.lastKm.toLocaleString('en-US')} km` : '—'),
    },
    {
      label: t.signalTest,
      mono: true,
      render: (r) => (r.testStatus.validUntilDate ? formatCkanDate(r.testStatus.validUntilDate) : '—'),
    },
    {
      label: t.signalRecalls,
      render: (r) => (r.recalls.length > 0 ? t.openRecallsCount.replace('{n}', String(r.recalls.length)) : t.noOpenRecalls),
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      className="compare-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="compare-modal-title"
    >
      <div className="dialog-header">
        <h2 id="compare-modal-title" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
          {t.compareTitle}
        </h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexShrink: 0 }}>
          {pinned.length > 0 && (
            <button type="button" className="btn-secondary" style={{ whiteSpace: 'nowrap' }} onClick={onClear}>
              {t.compareClear}
            </button>
          )}
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="dialog-body">
        {pinned.length === 0 ? (
          <p className="signal-sub">{t.compareEmpty}</p>
        ) : (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>{t.compareMetric}</th>
                  {pinned.map((car) => (
                    <th key={car.plateDigits}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <span className="mono">{car.plateFormatted}</span>
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={() => onRemove(car.plateDigits)}
                          aria-label={`${t.compareRemove} ${car.plateFormatted}`}
                        >
                          <X size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {pinned.map((car) => (
                      <td key={car.plateDigits}>
                        {row.mono ? <span className="mono">{row.render(car)}</span> : row.render(car)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </dialog>
  );
}
