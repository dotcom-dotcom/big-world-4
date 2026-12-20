import { useId } from 'react';
import type { ElementType, RarityType } from '../../types/card.ts';

const tiers: Record<RarityType, number> = {common:0, rare:1, epic:2, legendary:3, mythic:4};
// Large, illustrated edge motifs. The artwork centre and card text stay clear.
export function ElementFiligree({element, rarity}: {element:ElementType; rarity:RarityType}) {
 const id = useId().replace(/:/g,'');
 const tier=tiers[rarity];
 const colors: Record<ElementType, [string,string,string]> = {
 fire:['#35140e','#e94b19','#ffe49a'], water:['#10385b','#39b9ed','#dcfaff'],
 dark:['#170d2c','#7144a0','#c4a1ff'], lightning:['#24225b','#777cff','#e2f5ff'],
 light:['#79501c','#eebd50','#fff9d8'], earth:['#35271e','#97714d','#e4bf82'],
 nature:['#163c24','#479a4b','#d0ef83']
 };
 const [dark,mid,bright]=colors[element];
 const motif = {
 fire:<><path d="M5 108 Q-4 78 20 54 Q15 79 32 76 Q48 59 40 24 Q70 48 59 70 Q80 58 75 38 Q99 74 77 103 Q50 129 5 108Z" fill={mid} stroke={dark} strokeWidth="4"/><path d="M19 105 Q14 86 34 70 Q29 91 45 87 Q60 77 55 60 Q82 93 61 110Z" fill={bright}/><path d="M8 110 Q38 97 49 115 M52 109 Q70 94 78 89" fill="none" stroke={dark} strokeWidth="3"/></>,
 water:<><path d="M-8 96 Q14 49 42 64 Q66 77 77 40 Q89 71 69 90 Q48 108 29 91 Q15 81 -8 110Z" fill={mid} stroke={dark} strokeWidth="4"/><path d="M-3 96 Q20 64 43 77 Q66 91 78 62 M4 109 Q22 91 40 100 Q60 110 76 93" fill="none" stroke={bright} strokeWidth="4" strokeLinecap="round"/><path d="M48 33 Q32 52 48 58 Q65 52 48 33Z" fill={bright} stroke={mid} strokeWidth="3"/></>,
 dark:<><path d="M-8 112 Q6 77 27 79 Q7 63 32 41 Q28 62 49 64 Q77 61 71 33 Q100 61 76 83 Q99 88 91 111Z" fill={dark} stroke={mid} strokeWidth="4"/><path d="M5 106 Q28 76 48 88 Q67 99 82 72 M23 77 Q39 61 53 72" fill="none" stroke={bright} strokeWidth="3" opacity=".8"/></>,
 lightning:<><path d="M-8 110 L22 70 9 65 48 24 42 52 61 49 42 81 60 78 28 117 33 93Z" fill={mid} stroke={dark} strokeWidth="4"/><path d="M1 104 L32 68 22 65 46 39 36 62 48 58 32 87 44 85 25 108" fill="none" stroke={bright} strokeWidth="4"/><path d="M55 69 L70 57 65 45 85 32 M40 91 L63 89 71 101" fill="none" stroke={bright} strokeWidth="3"/></>,
 light:<><path d="M-8 109 Q15 73 34 80 L26 51 48 70 58 28 65 68 88 54 77 84 96 91 69 106 46 116Z" fill={mid} stroke={dark} strokeWidth="4"/><path d="M9 103 Q35 79 48 94 L58 48 62 88 80 72 66 102Z" fill={bright}/><path d="M32 80 L22 65 M75 66 L86 42" stroke={bright} strokeWidth="3"/></>,
 earth:<><path d="M-6 105 L6 71 27 56 47 64 63 43 87 66 94 104 72 119 22 116Z" fill={mid} stroke={dark} strokeWidth="5"/><path d="M6 71 L27 56 47 64 36 82 15 87Z M47 64 L63 43 87 66 66 78Z" fill={bright}/><path d="M36 82 L66 78 72 119 22 116Z" fill={dark} opacity=".7"/><path d="M15 87 L36 82 47 95 66 78 87 66 M47 95 L41 111" fill="none" stroke={dark} strokeWidth="3"/></>,
 nature:<><path d="M-6 116 Q22 81 64 47 M19 92 Q3 54 30 35 Q48 68 19 92Z M39 77 Q40 36 72 25 Q79 62 39 77Z M43 86 Q67 62 93 74 Q77 103 43 86Z" fill={mid} stroke={dark} strokeWidth="4" strokeLinejoin="round"/><path d="M-6 116 Q22 81 64 47 M19 92 L29 47 M39 77 L65 37 M43 86 L82 77" fill="none" stroke={bright} strokeWidth="3"/><path d="M4 103 Q22 102 30 116" fill="none" stroke={dark} strokeWidth="4"/></>
 }[element];
 return <span className="element-filigree" aria-hidden="true" style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none',zIndex:4}}>
 <style>{`@keyframes elementalBreath {0%,100%{opacity:.72;transform:scale(1)} 50%{opacity:1;transform:scale(1.035)}} @media(prefers-reduced-motion:reduce){.element-filigree *{animation:none!important}}`}</style>
 <svg viewBox="0 0 240 240" preserveAspectRatio="none" width="100%" height="100%" style={{display:'block'}}>
 <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={bright}/><stop offset=".5" stopColor={mid}/><stop offset="1" stopColor={dark}/></linearGradient></defs>
 {Array.from({length:2+Math.floor(tier/2)},(_,i)=>{
 const right=i%2===1, bottom=i>=2;
 const size=0.58+tier*.075;
 return <g key={i} transform={`translate(${right?240:0} ${bottom?0:240}) scale(${right?-size:size} ${bottom?-size:size})`}>
 <g style={{animation:`elementalBreath ${5+i}s ease-in-out ${-i}s infinite`,transformOrigin:'35px 95px'}}>{motif}</g></g>;
 })}
 {tier>=3 && <path d="M5 65 Q14 105 5 145 M235 95 Q226 135 235 175" fill="none" stroke={bright} strokeWidth={tier===4?3:2} opacity=".8"/>}
 </svg></span>;
}
