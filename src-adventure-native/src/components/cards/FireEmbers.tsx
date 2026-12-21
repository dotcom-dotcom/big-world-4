import type { RarityType } from '../../types/card.ts';

const emberCount: Record<RarityType, number> = {
  common: 1, rare: 2, epic: 2, legendary: 3, mythic: 4,
};

/** A few quiet embers; the card's own artwork stays in the foreground. */
export function FireEmbers({ rarity }: { rarity: RarityType }) {
  const count = emberCount[rarity];
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardEmberRise {
          0%, 18%, 100% { opacity: 0; transform: translateY(5px) scale(.65); }
          42% { opacity: .75; }
          78% { opacity: .25; transform: translateY(-20px) scale(.9); }
        }
        @media (prefers-reduced-motion: reduce) {
          .card-ember-dot { animation: none !important; opacity: .35 !important; }
        }
      `}</style>
      <span style={{ position: 'absolute', inset: '72% 0 0', background: 'linear-gradient(0deg, rgba(255,91,24,.12), transparent)', opacity: .35 }} />
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className="card-ember-dot"
          style={{
            position: 'absolute',
            left: (12 + i * 23) + '%',
            bottom: (8 + (i % 2) * 8) + '%',
            width: 2 + (i % 2),
            height: 2 + (i % 2),
            borderRadius: '50%',
            background: '#ffd18a',
            boxShadow: '0 0 5px 1px rgba(255,106,35,.55)',
            opacity: 0,
            animation: `cardEmberRise ${5 + i}s ease-out ${i * 1.1}s infinite`,
          }}
        />
      ))}
    </span>
  );
}
