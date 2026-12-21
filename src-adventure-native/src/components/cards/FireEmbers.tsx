import type { RarityType } from '../../types/card.ts';
const levels: Record<RarityType, number> = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };

export function FireEmbers({ rarity }: { rarity: RarityType }) {
  const level = levels[rarity];
  return <span className="fire-embers" aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit' }}>
    <style>{`
      @keyframes emberRise {
        0%, 12% { opacity: 0; transform: translate(0, 8px) scale(.5); }
        35% { opacity: .9; }
        70% { opacity: .5; }
        100% { opacity: 0; transform: translate(12px, -55px) scale(.2); }
      }
      @keyframes fireHeat {
        0%, 100% { opacity: .18; }
        40% { opacity: .65; }
        65% { opacity: .3; }
      }
      @media (prefers-reduced-motion: reduce) {
        .fire-embers * { animation: none !important; }
      }
    `}</style>
    <span style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 0% 95%, rgba(255,100,25,.65), transparent 48%), radial-gradient(ellipse at 100% 10%, rgba(255,150,40,.45), transparent 40%)', opacity: .2 + level * .1, animation: `fireHeat ${5 - level * .5}s ease-in-out infinite` }} />
    {Array.from({ length: 5 + level * 4 }, (_, i) => <span key={i} style={{
      position: 'absolute', left: (i % 2 ? 83 + (i * 7 % 15) : 2 + (i * 11 % 16)) + '%',
      top: (15 + i * 19 % 83) + '%', width: 2 + i % 3, height: 2 + i % 3,
      borderRadius: '50%', background: '#ffba59', boxShadow: '0 0 5px 1px #ff6b1c',
      opacity: 0, animation: `emberRise ${4 + i % 4}s ease-out ${i * .47}s infinite`,
    }} />)}
  </span>;
}
