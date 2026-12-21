import type { RarityType } from '../../types/card.ts';

const mistOpacity: Record<RarityType, number> = {
  common: .12, rare: .15, epic: .18, legendary: .21, mythic: .24,
};

/** A single slow veil; it never covers the center of the illustration. */
export function ShadowMist({ rarity }: { rarity: RarityType }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardShadowVeil {
          0%, 20%, 100% { transform: translateX(-8%) translateY(5%); opacity: .12; }
          50% { transform: translateX(8%) translateY(-3%); opacity: .52; }
          76% { opacity: .2; }
        }
        @media (prefers-reduced-motion: reduce) { .card-shadow-veil { animation: none !important; } }
      `}</style>
      <span
        className="card-shadow-veil"
        style={{
          position: 'absolute', inset: '35% -12% -8%',
          background: 'radial-gradient(ellipse at 20% 75%, rgba(32,14,57,.68), transparent 56%), radial-gradient(ellipse at 78% 62%, rgba(145,105,190,.38), transparent 52%)',
          filter: 'blur(9px)',
          opacity: mistOpacity[rarity],
          animation: 'cardShadowVeil 12s ease-in-out infinite',
        }}
      />
    </span>
  );
}
