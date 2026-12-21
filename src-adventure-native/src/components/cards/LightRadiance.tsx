import type { RarityType } from '../../types/card.ts';

const beamOpacity: Record<RarityType, number> = {
  common: .18, rare: .2, epic: .23, legendary: .26, mythic: .3,
};

/** A single warm beam sweeps across the art without washing it out. */
export function LightRadiance({ rarity }: { rarity: RarityType }) {
  return (
    <span aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 2, borderRadius: 'inherit' }}>
      <style>{`
        @keyframes cardLightBeam {
          0%, 18%, 100% { transform: translateX(-160%) rotate(18deg); opacity: 0; }
          42% { opacity: .8; }
          72% { transform: translateX(240%) rotate(18deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .card-light-beam { animation: none !important; opacity: .12 !important; } }
      `}</style>
      <span style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,235,155,.16), transparent 64%)' }} />
      <i
        className="card-light-beam"
        style={{
          position: 'absolute', top: '-28%', left: '-42%', width: '26%', height: '155%',
          transform: 'rotate(18deg)',
          background: 'linear-gradient(90deg, transparent, rgba(255,248,202,.72), transparent)',
          opacity: 0,
          animation: 'cardLightBeam 10s ease-in-out infinite',
          filter: 'blur(1px)',
        }}
      />
      <span style={{ position: 'absolute', inset: 0, boxShadow: `inset 0 0 24px rgba(255,220,126,${beamOpacity[rarity] * .35})` }} />
    </span>
  );
}
