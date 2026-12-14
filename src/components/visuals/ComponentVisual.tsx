import { useState } from 'react';
import { resolveVisualImage } from '../../data/assetOverrides';
import type { VisualId } from '../../types/game';
import { renderActuatorSvg } from './ActuatorVisuals';
import { renderCabinetPartSvg } from './CabinetPartsVisuals';
import { renderSensorSvg } from './SensorVisuals';
import { renderSystemSvg } from './SystemVisuals';
import { renderZona2Svg } from './Zona2Visuals';

interface ComponentVisualProps {
  visualId: VisualId;
  label: string;
  compact?: boolean;
}

export function ComponentVisual({ visualId, label, compact = false }: ComponentVisualProps) {
  const imageSrc = resolveVisualImage(visualId);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgFailed = Boolean(imageSrc && failedSrc === imageSrc);

  if (imageSrc && !imgFailed) {
    return (
      <div className={`visual-stage visual-stage--iso ${compact ? 'visual-stage--compact' : ''}`}>
        <img
          src={imageSrc}
          alt={label}
          className="visual-stage__photo"
          loading="lazy"
          onError={() => setFailedSrc(imageSrc)}
        />
      </div>
    );
  }

  const content =
    renderCabinetPartSvg(visualId) ??
    renderSystemSvg(visualId) ??
    renderSensorSvg(visualId) ??
    renderActuatorSvg(visualId) ??
    renderZona2Svg(visualId);

  return (
    <div className={`visual-stage visual-stage--iso ${compact ? 'visual-stage--compact' : ''}`}>
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 360 210"
        className="visual-stage__svg"
      >
        <title>{label}</title>
        {/* Unified warm ochre-yellow #EBB93E studio backdrop matching the 3D isometric hardware renders */}
        <rect width="360" height="210" fill="#EBB93E" />
        {content}
      </svg>
    </div>
  );
}
