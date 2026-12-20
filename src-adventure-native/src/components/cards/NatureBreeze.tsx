import type { CSSProperties } from 'react';
import type { RarityType } from '../../types/card.ts';
const levels: Record<RarityType, number> = {common:0,rare:1,epic:2,legendary:3,mythic:4};
export function NatureBreeze({rarity}: {rarity:RarityType}) {
 const n=levels[rarity];
 return <span className="nature-breeze" aria-hidden="true" style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none',zIndex:3,borderRadius:'inherit'}}>
 <style>{`
 @keyframes leafOrbit {0%{transform:translate(0,0) rotate(0deg)} 25%{transform:translate(12px,-10px) rotate(90deg)} 50%{transform:translate(18px,2px) rotate(180deg)} 75%{transform:translate(6px,12px) rotate(270deg)} 100%{transform:translate(0,0) rotate(360deg)}}
 @keyframes natureWind {0%,20%,100%{opacity:0;transform:translateX(-35%)} 35%{opacity:.55} 65%{opacity:.3;transform:translateX(40%)} 80%{opacity:0;transform:translateX(65%)}}
 @media(prefers-reduced-motion:reduce){.nature-breeze *{animation:none!important}}
 `}</style>
 {Array.from({length:4+n*2},(_,i)=><span key={i} style={{position:'absolute',left:(i%2?86:3)+'%',top:(5+i*19)%86+'%',width:(10+i%3*3)+'%',aspectRatio:'1',filter:'drop-shadow(0 2px 2px #173c20aa)',animation:`leafOrbit ${5+i%4*.7}s linear ${-i*.8}s infinite`}}>
 <svg viewBox="0 0 40 40" width="100%" height="100%"><path d="M5 32 Q2 5 35 4 Q39 30 9 34Z" fill={i%2?'#6fbd55':'#3e9149'} stroke="#245f34" strokeWidth="1.5"/><path d="M5 36 Q18 20 34 6 M15 24 L12 13 M22 17 L30 19" fill="none" stroke="#c0e890" strokeWidth="1.5"/></svg></span>)}
 {Array.from({length:2+n},(_,i)=><span key={i} style={{position:'absolute',left:'-20%',top:(15+i*17)%85+'%',width:'110%',height:'15%',opacity:0,animation:`natureWind ${7+i*.4}s ease-in-out ${-i*1.1}s infinite`}}>
 <svg viewBox="0 0 160 30" preserveAspectRatio="none" width="100%" height="100%"><path d="M0 19 Q40 1 80 15 T160 10 M20 25 Q60 12 95 22 T160 18" fill="none" stroke="#c8f6c4" strokeWidth="2" strokeLinecap="round"/></svg></span>)}
 </span>;
}
