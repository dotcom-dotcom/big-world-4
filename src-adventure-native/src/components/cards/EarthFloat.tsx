import type { CSSProperties } from 'react';
import type { RarityType } from '../../types/card.ts';

const count: Record<RarityType, number> = { common: 3, rare: 4, epic: 6, legendary: 8, mythic: 10 };
const positions = [[5,19],[88,26],[10,68],[87,78],[22,9],[76,9],[24,89],[73,91],[3,45],[96,52]];
const shapes = [
  'M8 28 L23 7 L53 3 L78 17 L94 40 L83 65 L57 86 L27 78 L5 53 Z',
  'M5 33 L19 12 L43 4 L74 12 L92 33 L87 60 L68 79 L36 88 L12 67 Z',
  'M7 22 L32 5 L64 10 L88 29 L96 53 L73 78 L43 88 L15 69 L3 46 Z',
];
const facets = [
  'M8 28 L23 7 L53 3 L63 24 L34 39 Z',
  'M5 33 L19 12 L43 4 L62 22 L31 40 Z',
  'M7 22 L32 5 L64 10 L69 28 L36 38 Z',
];
const shadows = [
  'M34 39 L63 24 L94 40 L83 65 L57 86 L48 59 Z',
  'M31 40 L62 22 L92 33 L87 60 L68 79 L48 57 Z',
  'M36 38 L69 28 L96 53 L73 78 L43 88 L52 57 Z',
];

/** Small faceted floating stones, kept at the artwork edges. */
export function EarthFloat({ rarity }: { rarity: RarityType }) {
  return <span className="earth-float" aria-hidden="true" style={{position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:3, borderRadius:'inherit'}}>
    <style>{`
      @keyframes earthHover {
        0%,100% { transform:translateY(0) rotate(-5deg); }
        50% { transform:translateY(-9%) rotate(7deg); }
      }
      @media (prefers-reduced-motion: reduce) { .earth-float * { animation:none !important; } }
    `}</style>
    {positions.slice(0,count[rarity]).map(([x,y],i) => {
      const s=i%shapes.length;
      return <span key={i} style={{position:'absolute',left:x+'%',top:y+'%',width:(12+i%3*3)+'%',aspectRatio:'1',marginLeft:'-5%',filter:'drop-shadow(0 3px 3px #20160d99)',animation:`earthHover ${3.5+i%4*.5}s ease-in-out ${-i*.63}s infinite` } as CSSProperties}>
        <svg viewBox="0 0 100 92" width="100%" height="100%">
          <path d={shapes[s]} fill="#906443" stroke="#4e3629" strokeWidth="3" strokeLinejoin="round"/>
          <path d={facets[s]} fill="#d6a574"/>
          <path d={shadows[s]} fill="#5d4032"/>
          <path d="M18 49 L32 43 L44 51 L39 63 L25 62 Z" fill="#b78356" opacity=".8"/>
        </svg>
      </span>;
    })}
  </span>;
}
