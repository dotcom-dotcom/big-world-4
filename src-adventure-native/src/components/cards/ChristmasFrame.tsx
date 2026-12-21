import type { ReactElement } from 'react';

/** A separate winter festival frame, independent of the card's elemental border. */
export function ChristmasFrame(): ReactElement {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 240 360" preserveAspectRatio="none"
    style={{position:'absolute',inset:0,width:'100%',height:'100%',pointerEvents:'none',zIndex:5}}>
    <rect x="3" y="3" width="234" height="354" rx="13" fill="none" stroke="#103d35" strokeWidth="6"/>
    <rect x="6" y="6" width="228" height="348" rx="11" fill="none" stroke="#eac77c" strokeWidth="2"/>
    {[[0,0,1,1],[240,0,-1,1],[240,360,-1,-1],[0,360,1,-1]].map(([x,y,sx,sy],i)=>
      <g key={i} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
        <path d="M3 39Q4 16 13 7Q24 2 40 3L33 9 19 13 12 24 9 36Z" fill="#174d3d" stroke="#e6bd72" strokeWidth="1.5"/>
        <path d="M6 29L14 18 10 16 22 12 20 8 32 6 25 16 17 19 13 28Z" fill="#4a9b71"/>
        <path d="M5 15Q8 4 20 5L26 7 17 10 12 15 9 23Z" fill="#e8f6ff" stroke="#a9d7e8" strokeWidth="1"/>
        <circle cx="16" cy="17" r="3.4" fill="#b82236" stroke="#ffb5a1" strokeWidth=".8"/>
        <circle cx="21" cy="19" r="2.8" fill="#e44949"/>
      </g>)}
    <path d="M92 5L103 9 114 5 120 11 126 5 137 9 148 5" fill="none" stroke="#f2d68e" strokeWidth="2"/>
    <path d="M120 5L125 11 120 17 115 11Z" fill="#e8f6ff" stroke="#83c8e5" strokeWidth="1"/>
  </svg>;
}
