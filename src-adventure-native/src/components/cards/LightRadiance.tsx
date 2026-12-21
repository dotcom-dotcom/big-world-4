import type { RarityType } from '../../types/card.ts';
const levels: Record<RarityType, number> = { common: 0, rare: 1, epic: 2, legendary: 3, mythic: 4 };

export function LightRadiance({ rarity }: { rarity: RarityType }) {
  const level = levels[rarity];
  return <span className="light-radiance" aria-hidden="true" style={{position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:2, borderRadius:'inherit'}}>
    <style>{`
      @keyframes radianceSweep {
        0%, 15%, 100% { opacity:0; transform:translateX(-20%) rotate(-18deg); }
        35% { opacity:.7; } 55% { opacity:1; transform:translateX(12%) rotate(-18deg); }
        80% { opacity:0; transform:translateX(35%) rotate(-18deg); }
      }
      @keyframes radianceGlow { 0%,100% {opacity:.35} 50% {opacity:.85} }
      @keyframes radianceMote { 0%,25%,100% {opacity:0; transform:translateY(8px)} 45%,65% {opacity:.9} 90% {opacity:0; transform:translateY(-24px)} }
      @media (prefers-reduced-motion: reduce) { .light-radiance * { animation:none !important; } }
    `}</style>
    <span style={{position:'absolute', inset:0, background:'radial-gradient(ellipse at 50% 0%, rgba(255,244,184,.42), transparent 65%), radial-gradient(ellipse at 100% 100%, rgba(255,210,100,.32), transparent 45%)', animation:`radianceGlow ${6-level*.5}s ease-in-out infinite`}} />
    {Array.from({length:3+level*2},(_,i)=><span key={i} style={{position:'absolute', top:'-35%', left:(i*19%110-10)+'%', width:(5+i%4*2)+'%', height:'175%', background:'linear-gradient(90deg, transparent, rgba(255,247,199,.65), transparent)', transform:'rotate(-18deg)', opacity:0, animation:`radianceSweep ${9-level*.7+i*.35}s ease-in-out ${i*.38}s infinite`, mixBlendMode:'screen'}} />)}
    {Array.from({length:5+level*4},(_,i)=><span key={i} style={{position:'absolute', left:(5+i*31%90)+'%', top:(8+i*23%84)+'%', width:2+i%3, height:2+i%3, borderRadius:'50%', background:'#fff4c3', boxShadow:'0 0 6px 1px #ffd36a', opacity:0, animation:`radianceMote ${5+i%4}s ease-out ${i*.37}s infinite`}} />)}
  </span>;
}
