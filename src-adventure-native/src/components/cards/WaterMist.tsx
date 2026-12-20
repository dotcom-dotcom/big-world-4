import { useId } from 'react';
import type { RarityType } from '../../types/card.ts';
const levels: Record<RarityType, number> = { common:0, rare:1, epic:2, legendary:3, mythic:4 };

/** Water film, moving caustics, droplets and drifting sea spray. */
export function WaterMist({ rarity }: { rarity: RarityType }) {
  const level = levels[rarity];
  const id = useId().replace(/:/g,'');
  return <span aria-hidden="true" className="water-fx" style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none',zIndex:3,borderRadius:'inherit'}}>
    <style>{`
      @keyframes waterCaustic { 0%,100% { transform:translate(-6%,2%) scale(1.08); opacity:.35 } 50% { transform:translate(5%,-3%) scale(1.18); opacity:.8 } }
      @keyframes waterVeil { 0%,12%,100% { transform:translateX(-65%); opacity:0 } 35% {opacity:.55} 65% {transform:translateX(35%);opacity:.3} 85% {transform:translateX(75%);opacity:0} }
      @keyframes waterRun { 0%,45%,100% { transform:translateY(0); opacity:.8 } 60% {transform:translateY(12px);opacity:1} 80% {transform:translateY(20px);opacity:.3} }
      @media(prefers-reduced-motion:reduce){.water-fx * {animation:none!important}}
    `}</style>
    <svg viewBox="0 0 240 210" preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:.42+level*.11}}>
      <defs>
        <linearGradient id={id+'wet'} x2=".8" y2="1"><stop stopColor="#b8f2ff" stopOpacity=".38"/><stop offset=".32" stopColor="#268dcc" stopOpacity=".04"/><stop offset=".7" stopColor="#08669a" stopOpacity=".18"/><stop offset="1" stopColor="#9eeaff" stopOpacity=".38"/></linearGradient>
        <linearGradient id={id+'line'} x2="1" y2="1"><stop stopColor="#e0faff"/><stop offset=".5" stopColor="#4bc7ff" stopOpacity=".3"/><stop offset="1" stopColor="#d1f8ff"/></linearGradient>
      </defs>
      <rect width="240" height="210" fill={'url(#'+id+'wet)'}/>
      <g style={{transformOrigin:'center',animation:'waterCaustic 5s ease-in-out infinite'}} fill="none" stroke={'url(#'+id+'line)'} strokeWidth={1.4}>
        <path d="M-20 38 Q12 15 43 36 T105 32 T170 40 T260 24 M-20 69 Q18 42 47 65 T109 60 T177 68 T260 52 M-20 101 Q12 77 48 97 T115 93 T183 102 T260 85 M-20 136 Q17 111 50 131 T120 128 T187 136 T260 120 M-20 173 Q20 146 54 168 T125 163 T194 172 T260 155"/>
        <path d="M18 -10 Q45 18 43 36 T47 65 T48 97 T50 131 T54 168 T58 220 M91 -10 Q112 12 105 32 T109 60 T115 93 T120 128 T125 163 T130 220 M158 -10 Q179 16 170 40 T177 68 T183 102 T187 136 T194 172 T199 220" opacity=".65"/>
      </g>
      {Array.from({length:5+level*2},(_,i)=>{const x=8+(i*47+13)%222,y=5+(i*31+9)%185;return <g key={i} transform={`translate(${x} ${y})`}><g style={{animation:`waterRun ${5+i%4}s ease-in-out ${i*.37}s infinite`}}><path d="M0 -5 C-1 -2 -4 1 -4 4 A4 4 0 0 0 4 4 C4 1 1 -2 0 -5Z" fill="#329bcd" fillOpacity=".48" stroke="#b8efff" strokeWidth=".8"/><path d="M-2 2 Q-3 4 -1 5" fill="none" stroke="#efffff" strokeWidth="1.3"/></g></g>})}
    </svg>
    <span style={{position:'absolute',inset:'-20%',background:'radial-gradient(ellipse at 25% 55%,rgba(194,242,255,.8),transparent 38%),radial-gradient(ellipse at 70% 42%,rgba(104,204,255,.65),transparent 42%)',filter:'blur(7px)',mixBlendMode:'screen',opacity:0,animation:`waterVeil ${9-level*.7}s ease-in-out infinite`}}/>
    {level>=2 && <span style={{position:'absolute',inset:'-20%',background:'radial-gradient(ellipse at 80% 65%,rgba(176,233,255,.8),transparent 40%)',filter:'blur(10px)',mixBlendMode:'screen',opacity:0,animation:'waterVeil 8s ease-in-out 2s infinite reverse'}}/>}
  </span>;
}
