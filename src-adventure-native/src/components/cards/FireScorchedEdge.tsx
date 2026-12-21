import { useId, type ReactElement } from 'react';
import type { RarityType } from '../../types/card.ts';

// Each tier removes more of the corners, while leaving the card's text intact.
const burnSize: Record<RarityType, number> = {
  common: 0.85, rare: 1.05, epic: 1.25, legendary: 1.5, mythic: 1.8,
};
const corner: [number, number][] = [
  [0, 0], [42, 0], [37, 4], [31, 3], [27, 9], [23, 7],
  [18, 15], [14, 12], [10, 22], [7, 20], [4, 32], [0, 38],
];
function corners(rarity: RarityType): [number, number][][] {
  const s = burnSize[rarity];
  return [
    corner.slice(1).map(([x,y]): [number, number] => [x*s,y*s]).reverse(),
    corner.slice(1).map(([x,y]): [number, number] => [240-x*s,y*s]),
    corner.slice(1).map(([x,y]): [number, number] => [240-x*s,360-y*s]).reverse(),
    corner.slice(1).map(([x,y]): [number, number] => [x*s,360-y*s]),
  ];
}
export function fireCardCutout(rarity: RarityType): string {
  return 'polygon(' + corners(rarity).flat().map(([x,y]) => `${x/240*100}% ${y/360*100}%`).join(', ') + ')';
}
export function FireScorchedEdge({ rarity }: { rarity: RarityType }): ReactElement {
  const id = useId().replace(/:/g, '');
  const s = burnSize[rarity];
  const edge = corner.slice(1).map(([x,y],i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const shape = 'M0 0 ' + corner.slice(1).map(([x,y]) => `L${x} ${y}`).join(' ') + ' Z';
  return <svg className="fire-scorched-edge" style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:4, overflow:'hidden' }} viewBox="0 0 240 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-char`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#080605"/><stop offset=".55" stopColor="#21140f"/><stop offset=".85" stopColor="#583124"/><stop offset="1" stopColor="#9b4823"/>
      </linearGradient>
    </defs>
    {[[0,0,1,1],[240,0,-1,1],[240,360,-1,-1],[0,360,1,-1]].map(([x,y,sx,sy],i) =>
      <g key={i} transform={`translate(${x} ${y}) scale(${sx*s} ${sy*s})`}>
        <path d={shape} fill={`url(#${id}-char)`}/>
        <path d={edge} fill="none" stroke="#ff6a19" strokeWidth="8" strokeLinejoin="round" opacity=".32"/>
        <path d="M2 4 L12 8 16 5 M4 13 L10 17 12 25 M17 2 L23 6 30 2" fill="none" stroke="#746056" strokeWidth="2" opacity=".65"/>
        <path d={edge} fill="none" stroke="#26140f" strokeWidth="12" strokeLinejoin="round" opacity=".9"/>
        <path d={edge} fill="none" stroke="#f77928" strokeWidth="3" strokeLinejoin="round" opacity=".95"/>
        <path d="M6 12 L12 9 15 5 M9 20 L15 17 18 11 M23 5 L28 3" fill="none" stroke="#a94a22" strokeWidth="1.2" opacity=".7"/>
      </g>)}
  </svg>;
}
