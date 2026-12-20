import type { ReactElement } from 'react';
import type { ScreenId } from '../../types/navigation.ts';

// Original vector scenes for the feature entrances.
export function RealmIllustration({ screen }: { screen: ScreenId }): ReactElement | null {
  if (screen === 'menu' || screen === 'settings') return null;
  const colors = { collection: ['#304b83','#8ecbff'], 'deck-builder': ['#49326e','#dfb1ff'], adventure: ['#244f50','#a7e9b3'], shop: ['#79502c','#ffe09a'], arena: ['#652d45','#ffb0ad'] }[screen];
  return <div className="realm-illustration" aria-hidden="true" style={{background:'linear-gradient(110deg,'+colors[0]+',#17273e)',color:colors[1]}}>
    <svg viewBox="0 0 640 150" preserveAspectRatio="xMidYMid slice" role="presentation">
      <defs><radialGradient id="realm-glow"><stop stopColor={colors[1]} stopOpacity=".55"/><stop offset="1" stopColor={colors[1]} stopOpacity="0"/></radialGradient></defs>
      <ellipse cx="460" cy="75" rx="180" ry="100" fill="url(#realm-glow)"/>
      <g fill="none" stroke="currentColor" opacity=".35"><circle cx="460" cy="75" r="61"/><circle cx="460" cy="75" r="49" strokeDasharray="3 7"/><path d="M0 124 Q100 70 220 130 T440 120 T640 110"/></g>
      <g fill="currentColor" opacity=".8">{Array.from({length:18},(_,i)=><path key={i} d={`M${235+i*22} ${18+(i*37)%110} l3 5 -3 5 -3 -5Z`}/>)}</g>
      {screen==='collection' && <g stroke="currentColor" strokeWidth="3" fill="#263e65"><rect x="391" y="35" width="54" height="78" rx="7" transform="rotate(-20 418 74)"/><rect x="473" y="35" width="54" height="78" rx="7" transform="rotate(20 500 74)"/><rect x="430" y="23" width="60" height="94" rx="7"/><path d="M460 43l17 27-17 27-17-27Z" fill="currentColor"/></g>}
      {screen==='deck-builder' && <g stroke="currentColor" strokeWidth="3" fill="#3e315e"><path d="M395 92l65-32 65 32-65 34Z"/><path d="M395 78l65-32 65 32-65 34Z"/><path d="M395 63l65-32 65 32-65 34Z"/><path d="M460 44l10 17-10 17-10-17Z" fill="currentColor"/></g>}
      {screen==='adventure' && <g fill="#183d42" stroke="currentColor" strokeWidth="2"><path d="M350 126l65-86 35 48 28-66 83 104Z"/><path d="M405 126l63-67 40 67Z" fill="#35685c"/><path d="M370 126l12-35 12 35m135 0l12-43 14 43" fill="currentColor"/></g>}
      {screen==='shop' && <g stroke="currentColor" strokeWidth="3" fill="#654222"><path d="M403 70h114v49H403Z"/><path d="M403 70q0-36 57-36t57 36Z"/><path d="M403 78h114M430 38v80m60-80v80"/><rect x="450" y="72" width="20" height="23" rx="3" fill="currentColor"/></g>}
      {screen==='arena' && <g stroke="currentColor" strokeWidth="4" fill="#642e42"><path d="M460 28l42 18v35q-8 29-42 46-34-17-42-46V46Z"/><path d="M460 48l9 19-9 29-9-29Z" fill="currentColor"/></g>}
    </svg>
  </div>;
}
