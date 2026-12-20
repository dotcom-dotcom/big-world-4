import type { RarityType } from '../../types/card.ts';

const intensity: Record<RarityType, number> = {
  common: 0.22, rare: 0.36, epic: 0.52, legendary: 0.68, mythic: 0.85,
};

/** Decorative, intermittent mist. Never intercepts input or obscures card text. */
export function ShadowMist({ rarity }: { rarity: RarityType }) {
  const strength = intensity[rarity];
  const tier = Object.keys(intensity).indexOf(rarity);
  return (
    <span className="shadow-mist" aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, opacity: strength, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes shadowMistDrift {
          0%, 12%, 100% { opacity: 0; transform: translate3d(-12%, 7%, 0) scale(1.05); }
          32% { opacity: .65; }
          48% { opacity: 1; transform: translate3d(3%, -2%, 0) scale(1.15); }
          68% { opacity: .55; }
          83% { opacity: 0; transform: translate3d(13%, -9%, 0) scale(1.2); }
        }
        @media (prefers-reduced-motion: reduce) {
          .shadow-mist { display: none !important; }
        }
      `}</style>
      <span style={{
        position: 'absolute', inset: '-15%', opacity: 0,
        background: 'radial-gradient(ellipse at 12% 65%, rgba(132, 88, 190, .85), transparent 48%), radial-gradient(ellipse at 85% 25%, rgba(87, 58, 145, .9), transparent 45%), radial-gradient(ellipse at 48% 85%, rgba(28, 15, 55, .95), transparent 58%), radial-gradient(ellipse at 48% 35%, rgba(170, 140, 220, .45), transparent 40%)',
        filter: 'blur(9px)',
        animation: `shadowMistDrift ${11 - tier * 0.7}s ease-in-out ${tier * 0.35}s infinite`,
      } as import('react').CSSProperties} />
      {tier >= 2 && <span style={{
        position: 'absolute', inset: '-20%', opacity: 0,
        background: 'radial-gradient(ellipse at 15% 85%, rgba(18, 5, 38, .9), transparent 48%), radial-gradient(ellipse at 90% 20%, rgba(186, 132, 255, .7), transparent 36%)',
        filter: 'blur(12px)', animation: `shadowMistDrift ${8 - tier * 0.5}s ease-in-out 2s infinite reverse`,
      }} />}
    </span>
  );
}
