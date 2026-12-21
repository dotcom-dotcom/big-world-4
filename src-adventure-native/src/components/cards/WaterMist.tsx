import type { RarityType } from '../../types/card.ts';

const sheenOpacity: Record<RarityType, number> = {
  common: .22, rare: .25, epic: .28, legendary: .31, mythic: .34,
};

/** One soft wet sheen and two droplets keep Water readable without fogging the art. */
export function WaterMist({ rarity }: { rarity: RarityType }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardWaterSheen {
          0%, 18%, 100% { transform: translateX(-150%) rotate(18deg); opacity: 0; }
          38% { opacity: .75; }
          68% { transform: translateX(240%) rotate(18deg); opacity: .18; }
        }
        @keyframes cardWaterDrop {
          0%, 35%, 100% { transform: translateY(-5px); opacity: 0; }
          48% { opacity: .65; }
          76% { transform: translateY(13px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .card-water-sheen, .card-water-drop { animation: none !important; }
        }
      `}</style>
      <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(198,246,255,.08), transparent 42%, rgba(84,190,230,.1))' }} />
      <i
        className="card-water-sheen"
        style={{
          position: 'absolute', top: '-25%', left: '-35%', width: '32%', height: '150%',
          transform: 'rotate(18deg)',
          background: 'linear-gradient(90deg, transparent, rgba(225,250,255,.62), transparent)',
          opacity: 0,
          animation: 'cardWaterSheen 9s ease-in-out 1s infinite',
        }}
      />
      {[0, 1].map((i) => (
        <i
          key={i}
          className="card-water-drop"
          style={{
            position: 'absolute', left: (18 + i * 61) + '%', top: (22 + i * 31) + '%',
            width: 4, height: 7, borderRadius: '70% 30% 65% 35%',
            border: '1px solid rgba(221,249,255,.8)',
            background: 'rgba(91,190,226,.28)',
            boxShadow: '0 0 4px rgba(153,229,255,.4)',
            opacity: 0,
            animation: `cardWaterDrop 7s ease-in-out ${i * 2.7}s infinite`,
          }}
        />
      ))}
      <span style={{ position: 'absolute', inset: 0, boxShadow: `inset 0 0 0 1px rgba(150,225,255,${sheenOpacity[rarity]})` }} />
    </span>
  );
}
