import type { RarityType } from '../../types/card.ts';

const rockSize: Record<RarityType, number> = {
  common: 10, rare: 11, epic: 12, legendary: 13, mythic: 14,
};

/** Two slow, faceted stones stay near the edges of the card art. */
export function EarthFloat({ rarity }: { rarity: RarityType }) {
  const size = rockSize[rarity];
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardRockFloat {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-7px) rotate(5deg); }
        }
        @media (prefers-reduced-motion: reduce) { .card-rock { animation: none !important; } }
      `}</style>
      {[0, 1].map((i) => (
        <span
          key={i}
          className="card-rock"
          style={{
            position: 'absolute', left: i === 0 ? '5%' : '83%', top: i === 0 ? '70%' : '14%',
            width: size + (i ? 2 : 0) + '%', aspectRatio: '1',
            animation: `cardRockFloat ${4.8 + i}s ease-in-out ${i * -1.4}s infinite`,
            filter: 'drop-shadow(0 2px 2px rgba(20,13,8,.45))',
          }}
        >
          <svg viewBox="0 0 100 92" width="100%" height="100%">
            <path d={i === 0 ? 'M8 30 L28 7 L68 12 L92 39 L78 78 L40 88 L7 59Z' : 'M12 22 L48 5 L86 28 L90 65 L55 88 L18 72 L4 43Z'} fill="#906443" stroke="#4e3629" strokeWidth="4" strokeLinejoin="round" />
            <path d={i === 0 ? 'M28 7 L68 12 L56 42 L8 30Z' : 'M48 5 L86 28 L54 43 L12 22Z'} fill="#d6a574" />
            <path d={i === 0 ? 'M8 30 L56 42 L78 78 L40 88 L7 59Z' : 'M12 22 L54 43 L55 88 L18 72 L4 43Z'} fill="#5d4032" />
          </svg>
        </span>
      ))}
    </span>
  );
}
