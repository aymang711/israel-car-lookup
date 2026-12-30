import { Scale, X } from 'lucide-react';
import type { VehicleReport } from '../api/types';
import type { Translations } from '../i18n/translations';

interface CompareBarProps {
  pinned: VehicleReport[];
  t: Translations;
  onRemove: (plateDigits: string) => void;
  onOpen: () => void;
}

export function CompareBar({ pinned, t, onRemove, onOpen }: CompareBarProps) {
  if (pinned.length === 0) return null;

  return (
    <div className="compare-bar" role="region" aria-label={t.compareTitle}>
      <div className="compare-bar-inner">
        <Scale size={16} aria-hidden="true" />
        {pinned.map((car) => (
          <span key={car.plateDigits} className="compare-chip">
            <span className="mono">{car.plateFormatted}</span>
            <button
              type="button"
              onClick={() => onRemove(car.plateDigits)}
              aria-label={`${t.compareRemove} ${car.plateFormatted}`}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </span>
        ))}
        <button type="button" className="btn-primary" style={{ minBlockSize: '2.1rem', paddingBlock: '0.35rem', paddingInline: '1rem', borderRadius: '999px' }} onClick={onOpen}>
          {t.compareOpen}
        </button>
      </div>
    </div>
  );
}
