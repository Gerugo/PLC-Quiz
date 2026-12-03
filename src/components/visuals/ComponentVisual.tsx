import { useState } from 'react';
import { CUSTOM_IMAGE_OVERRIDES } from '../../data/assetOverrides';
import type { VisualId } from '../../types/game';
import { renderActuatorSvg } from './ActuatorVisuals';
import { renderCabinetPartSvg } from './CabinetPartsVisuals';
import { renderSensorSvg } from './SensorVisuals';
import { renderSystemSvg } from './SystemVisuals';

interface ComponentVisualProps {
  visualId: VisualId;
  label: string;
  compact?: boolean;
}

export function ComponentVisual({ visualId, label, compact = false }: ComponentVisualProps) {
  const overrideSrc = CUSTOM_IMAGE_OVERRIDES[visualId];
  const [imgFailed, setImgFailed] = useState(false);

  if (overrideSrc && !imgFailed) {
    return (
      <div className={`visual-stage ${compact ? 'visual-stage--compact' : ''}`}>
        <img
          src={overrideSrc}
          alt={label}
          className="visual-stage__photo"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const content =
    renderCabinetPartSvg(visualId) ??
    renderSystemSvg(visualId) ??
    renderSensorSvg(visualId) ??
    renderActuatorSvg(visualId);

  return (
    <div className={`visual-stage ${compact ? 'visual-stage--compact' : ''}`}>
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 360 210"
        className="visual-stage__svg"
      >
        <title>{label}</title>
        <defs>
          <pattern id={`grid-${visualId}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="360" height="210" fill="#0c1524" />
        <rect width="360" height="210" fill={`url(#grid-${visualId})`} />
        {content}
      </svg>
    </div>
  );
}
