import { useId, type ReactElement } from 'react';

// Decorative scorch stays on the perimeter, away from card text and controls.
export function FireScorchedEdge(): ReactElement {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="fire-scorched-edge" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4, overflow: 'hidden' }} viewBox="0 0 240 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-char`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#100c0b" />
          <stop offset=".48" stopColor="#3d2119" />
          <stop offset="1" stopColor="#120d0b" />
        </linearGradient>
        <linearGradient id={`${id}-ember`} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a72d10" />
          <stop offset=".5" stopColor="#ff9a32" />
          <stop offset="1" stopColor="#d64b18" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}-char)`} d="M0 0 H44 L39 4 33 3 29 9 24 7 19 15 15 12 11 22 7 20 5 32 0 38 Z M240 0 V52 L235 47 236 40 230 35 232 29 225 23 228 18 219 12 222 8 211 4 207 0 Z M0 360 V302 L5 307 4 315 11 319 9 326 17 330 15 337 25 341 23 347 37 351 42 360 Z M240 360 H192 L197 355 205 355 210 348 216 350 221 340 226 342 230 331 235 333 237 320 240 315 Z"/>
      <path fill="none" stroke={`url(#${id}-ember)`} strokeWidth="1.5" strokeLinejoin="round" d="M44 1 39 4 33 3 29 9 24 7 19 15 15 12 11 22 7 20 5 32 1 38 M239 52 235 47 236 40 230 35 232 29 225 23 228 18 219 12 222 8 211 4 207 1 M1 302 5 307 4 315 11 319 9 326 17 330 15 337 25 341 23 347 37 351 42 359 M192 359 197 355 205 355 210 348 216 350 221 340 226 342 230 331 235 333 237 320 239 315"/>
      <g className="fire-scorched-edge__embers" fill="#ffac45">
        <circle cx="9" cy="52" r="1.5"/><circle cx="230" cy="65" r="1.4"/>
        <circle cx="13" cy="291" r="1.2"/><circle cx="225" cy="310" r="1.6"/>
      </g>
    </svg>
  );
}

// Cut through the whole card, not just the decorative overlay.
export const FIRE_CARD_CUTOUT = 'polygon(0% 0%, 89% 0%, 90% 1%, 91% 0.7%, 92% 2.4%, 93% 1.9%, 94% 4%, 95% 3.5%, 96% 6%, 97% 5.4%, 98% 9%, 100% 10%, 100% 89%, 98% 90%, 98.5% 92%, 96% 92.8%, 96.5% 94.5%, 94% 95%, 94.5% 97%, 91% 96.8%, 89% 100%, 12% 100%, 11% 98%, 9% 98.5%, 8% 96%, 6% 96.5%, 6.5% 94%, 4% 94.5%, 4.5% 92%, 2% 91%, 2.5% 88%, 0% 86%)';
