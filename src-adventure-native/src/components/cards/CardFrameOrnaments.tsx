import type { ReactElement } from 'react';

/** Engraved corner hardware; decorative only, never intercepts card interaction. */
export function CardFrameOrnaments(): ReactElement {
  return (
    <span className="card-frame-ornaments" aria-hidden="true">
      {(['tl', 'tr', 'bl', 'br'] as const).map(corner => (
        <svg key={corner} className={'card-frame-corner card-frame-corner--' + corner}
          viewBox="0 0 40 40" fill="none" focusable="false">
          <path d="M2 30V12Q2 2 12 2H30L26 6H13Q6 6 6 13V26Z" fill="var(--foil-dark)" stroke="var(--foil-light)" strokeWidth="1.2"/>
          <path d="M7 23V14Q7 7 14 7H23L18 11H14L11 14V18Z" fill="var(--foil)" stroke="var(--foil-light)" strokeWidth=".8"/>
          <path d="M12 12L19 12 15 15 12 19Z" fill="var(--foil-light)"/>
          <path d="M29 3L35 3 32 6 27 6Z M3 29V35L6 32V27Z" fill="var(--foil)" stroke="var(--foil-light)" strokeWidth=".7"/>
          <path d="M18 7L21 4 M7 18L4 21" stroke="var(--foil-light)" strokeWidth="1"/>
        </svg>
      ))}
    </span>
  );
}
