import type { RarityType } from '../../types/card.ts';

const levels: Record<RarityType, number> = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };

/** Water condensation and drifting mist, clipped to the artwork. */
export function WaterMist({ rarity }: { rarity: RarityType }) {
  const level = levels[rarity];
  const drops = Array.from({ length: 7 + level * 3 }, (_, i) => ({
    x: 5 + ((i * 37 + 11) % 89), y: 5 + ((i * 23 + 7) % 83),
    size: 3 + (i * 7 % 5) + level * 0.45,
  }));
  return <span aria-hidden="true" className="water-condensation" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit' }}>
    <style>{`
      @keyframes waterMistPass {
        0%, 12%, 100% { opacity: 0; transform: translate3d(-35%, 8%, 0) scale(1.1); }
        38% { opacity: .7; }
        55% { opacity: 1; transform: translate3d(0%, 0%, 0) scale(1.15); }
        78% { opacity: .45; }
        90% { opacity: 0; transform: translate3d(35%, -8%, 0) scale(1.2); }
      }
      @keyframes waterDropSlide {
        0%, 65%, 100% { transform: translateY(0); }
        82% { transform: translateY(7px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .water-condensation * { animation: none !important; }
      }
    `}</style>
    <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(145deg, rgba(179,232,255,.22), transparent 36%, rgba(49,137,195,.12) 75%, rgba(192,235,255,.25))', opacity: .45 + level * .12 }} />
    {drops.map((d, i) => <span key={i} style={{
      position: 'absolute', left: d.x+'%', top: d.y+'%', width: d.size, height: d.size * 1.35,
      borderRadius: '48% 52% 55% 45%', border: '1px solid rgba(185,230,255,.65)',
      background: 'radial-gradient(ellipse at 30% 25%, rgba(255,255,255,.95), rgba(120,200,240,.28) 35%, rgba(20,70,115,.45) 80%)',
      boxShadow: '0 1px 2px rgba(12,54,90,.45)',
      animation: `waterDropSlide ${9 + i % 4}s ease-in-out ${i * .31}s infinite`,
    }} />)}
    <span style={{ position: 'absolute', inset: '-15%', opacity: 0,
      background: 'radial-gradient(ellipse at 22% 65%, rgba(202,239,255,.85), transparent 42%), radial-gradient(ellipse at 75% 35%, rgba(158,216,247,.8), transparent 45%), radial-gradient(ellipse at 50% 80%, rgba(223,246,255,.7), transparent 45%)',
      filter: 'blur(8px)', animation: `waterMistPass ${12 - level * .8}s ease-in-out infinite`,
      // Keep the mist translucent so the illustration remains visible.
      mixBlendMode: 'screen',
    }} />
    {level >= 2 && <span style={{ position: 'absolute', inset: '-20%', opacity: 0, background: 'radial-gradient(ellipse at 15% 25%, rgba(178,229,255,.7), transparent 45%), radial-gradient(ellipse at 85% 75%, rgba(215,246,255,.8), transparent 48%)', filter: 'blur(13px)', animation: `waterMistPass ${10 - level * .6}s ease-in-out 2s infinite reverse`, mixBlendMode: 'screen' }} />}
  </span>;
}
