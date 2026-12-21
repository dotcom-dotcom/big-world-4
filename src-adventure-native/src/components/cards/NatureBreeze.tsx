import type { RarityType } from '../../types/card.ts';

const leafOpacity: Record<RarityType, number> = {
  common: .48, rare: .54, epic: .6, legendary: .66, mythic: .72,
};

/** Two distinct leaves and one quiet breeze line: no particle cloud. */
export function NatureBreeze({ rarity }: { rarity: RarityType }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardLeafTurn {
          0%, 100% { transform: rotate(-16deg) translateY(0); }
          50% { transform: rotate(18deg) translateY(-5px); }
        }
        @keyframes cardLeafBreeze {
          0%, 100% { transform: translateX(-18%); opacity: 0; }
          35%, 65% { opacity: .35; }
          80% { transform: translateX(18%); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .card-leaf, .card-leaf-breeze { animation: none !important; } }
      `}</style>
      {[0, 1].map((i) => (
        <span
          key={i}
          className="card-leaf"
          style={{
            position: 'absolute', left: i === 0 ? '4%' : '84%', top: i === 0 ? '18%' : '72%',
            width: '12%', aspectRatio: '1',
            opacity: leafOpacity[rarity],
            transformOrigin: 'center',
            animation: `cardLeafTurn ${6 + i}s ease-in-out ${i * -2}s infinite`,
            filter: 'drop-shadow(0 2px 2px rgba(15,45,23,.45))',
          }}
        >
          <svg viewBox="0 0 40 40" width="100%" height="100%">
            <path d={i === 0 ? 'M5 34 Q1 5 35 4 Q39 30 9 35Z' : 'M5 7 Q33 0 36 31 Q10 39 5 7Z'} fill={i === 0 ? '#72bd55' : '#3f9149'} stroke="#245f34" strokeWidth="1.8" />
            <path d={i === 0 ? 'M5 36 Q19 20 34 6' : 'M4 6 Q21 20 37 32'} fill="none" stroke="#c0e890" strokeWidth="1.5" />
          </svg>
        </span>
      ))}
      <i
        className="card-leaf-breeze"
        style={{
          position: 'absolute', left: '-8%', top: '49%', width: '116%', height: '12%',
          borderTop: '1px solid rgba(200,246,196,.5)',
          borderRadius: '50%',
          animation: 'cardLeafBreeze 8s ease-in-out 1s infinite',
        }}
      />
    </span>
  );
}
