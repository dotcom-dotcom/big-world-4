import type { CSSProperties } from 'react';
import type { RarityType } from '../../types/card.ts';

const levels: Record<RarityType, number> = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };
// Distinct branching paths, drawn in artwork coordinates.
const bolts = [
  'M 16 -5 L 32 25 L 24 34 L 49 53 L 39 65 L 64 104',
  'M 104 0 L 84 22 L 93 32 L 65 52 L 77 60 L 48 100',
  'M 0 30 L 26 38 L 21 48 L 49 54 L 60 43 L 79 58 L 104 53',
  'M 75 -5 L 62 20 L 70 29 L 48 46 L 57 59 L 35 80 L 39 105',
  'M -4 76 L 20 64 L 30 72 L 50 46 L 63 53 L 81 28 L 105 19',
  'M 42 -5 L 52 17 L 43 28 L 65 43 L 55 55 L 83 78 L 76 104',
];
const forks = [
  'M 32 25 L 49 22 L 57 34 M 49 53 L 67 48 L 75 58',
  'M 84 22 L 70 19 L 62 32 M 65 52 L 47 48 L 38 62',
  'M 26 38 L 32 22 L 45 18 M 60 43 L 65 27 L 76 23',
  'M 62 20 L 44 25 L 37 40 M 57 59 L 73 65 L 80 81',
  'M 20 64 L 17 47 L 7 40 M 63 53 L 76 66 L 89 63',
  'M 52 17 L 68 19 L 76 31 M 55 55 L 38 58 L 30 74',
];
export function LightningStorm({ rarity }: { rarity: RarityType }) {
  const level = levels[rarity];
  return <span className="lightning-storm" aria-hidden="true" style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:3, borderRadius:'inherit' }}>
    <style>{`
      @keyframes electricStrike {
        0%, 56%, 100% { opacity:0; }
        57% { opacity:1; } 59% { opacity:.35; } 61% { opacity:1; }
        64% { opacity:.15; } 66% { opacity:.85; } 70% { opacity:0; }
      }
      @keyframes electricFlash {
        0%, 56%, 100% { opacity:0; } 57%, 61% { opacity:.75; }
        59%, 65% { opacity:.12; } 66% { opacity:.4; } 72% { opacity:0; }
      }
      @keyframes electricSpark {
        0%, 63%, 100% { opacity:0; transform:translate(0,0) scale(.3); }
        66% { opacity:1; transform:translate(0,0) scale(1); }
        79% { opacity:.8; } 90% { opacity:0; transform:translate(var(--dx),var(--dy)) scale(.2); }
      }
      @media (prefers-reduced-motion: reduce) { .lightning-storm * { animation:none !important; } }
    `}</style>
    {Array.from({length: 2 + level}, (_, i) => {
      const k = (i * 5 + level) % bolts.length;
      const duration = 7 - level * .55 + i * .55;
      const delay = i * 1.37;
      return <span key={i} style={{position:'absolute', inset:0, opacity:0, animation:`electricStrike ${duration}s linear ${delay}s infinite`}}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:'absolute', inset:0, width:'100%', height:'100%', overflow:'visible'}}>
          <path d={bolts[k]} fill="none" stroke="#3b62ff" strokeWidth={6 + level} opacity=".65" style={{filter:'blur(3px)'}} />
          <path d={bolts[k]} fill="none" stroke="#77baff" strokeWidth={2.5 + level*.35} strokeLinejoin="round" />
          <path d={bolts[k]} fill="none" stroke="#f2fbff" strokeWidth="1" strokeLinejoin="round" />
          <path d={forks[k]} fill="none" stroke="#a9d9ff" strokeWidth={1 + level*.2} />
        </svg>
      </span>;
    })}
    <span style={{position:'absolute', inset:0, opacity:0, background:'radial-gradient(ellipse at 48% 45%, rgba(205,231,255,.75), rgba(88,111,255,.25) 48%, transparent 80%)', animation:`electricFlash ${7-level*.55}s linear infinite`}} />
    {Array.from({length: 7 + level*5}, (_, i) => <span key={i} style={{
      position:'absolute', left:(12+(i*31)%78)+'%', top:(12+(i*23)%77)+'%',
      width:2+i%3, height:2+i%3, borderRadius:'50%', opacity:0,
      background:i%3 ? '#a9dcff' : '#ffd095', boxShadow:i%3 ? '0 0 6px 2px #599dff' : '0 0 5px 1px #ff963e',
      '--dx': ((i%2 ? 1 : -1)*(8+i%12))+'px', '--dy':(-8-i%17)+'px',
      animation:`electricSpark ${7-level*.55}s linear ${(i%3)*.12}s infinite`,
    } as CSSProperties} />)}
  </span>;
}
