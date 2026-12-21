import type { RarityType } from '../../types/card.ts';

const boltWidth: Record<RarityType, number> = {
  common: 2.2, rare: 2.6, epic: 3, legendary: 3.4, mythic: 3.8,
};

/** One crisp branching strike, shown briefly so the artwork remains clear. */
export function LightningStorm({ rarity }: { rarity: RarityType }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardLightningFlash {
          0%, 61%, 100% { opacity: 0; }
          63% { opacity: .95; }
          65% { opacity: .18; }
          67% { opacity: .78; }
          71% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .card-lightning-bolt { animation: none !important; opacity: .16 !important; } }
      `}</style>
      <svg
        className="card-lightning-bolt"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, animation: 'cardLightningFlash 8s linear 1s infinite' }}
      >
        <path d="M66 -5 L43 39 L55 40 L29 78 L42 50 L30 51 L53 12Z" fill="none" stroke="#73baff" strokeWidth={boltWidth[rarity] + 2} strokeLinejoin="bevel" opacity=".45" />
        <path d="M66 -5 L43 39 L55 40 L29 78 L42 50 L30 51 L53 12Z" fill="none" stroke="#eafaff" strokeWidth={boltWidth[rarity]} strokeLinejoin="bevel" />
        <path d="M45 38 L28 31 L20 18 M54 41 L74 34 L83 25" fill="none" stroke="#bfe5ff" strokeWidth="1.4" strokeLinejoin="bevel" />
      </svg>
    </span>
  );
}
