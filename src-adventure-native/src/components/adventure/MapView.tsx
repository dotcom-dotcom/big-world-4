import { useI18n } from '../../i18n.tsx';
import type { ReactElement } from 'react';
import type { AdventureMap } from '../../adventure/types.ts';
import { NODE_ICON, NODE_LABEL } from './nodeInfo.ts';

interface MapViewProps {
  map: AdventureMap;
  available: readonly string[];
  visited: readonly string[];
  position?: string | null;
  questTargets?: readonly string[];
  onChoose: (nodeId: string) => void;
}

/** Top-down world atlas. Only adjacent locations can be entered. */
export function MapView({ map, available, visited, position, questTargets = [], onChoose }: MapViewProps): ReactElement {
  const { t } = useI18n();
  const nodes = Object.values(map.nodes);
  // Scouting reveals landmarks within two steps of any explored location.
  const explored = nodes.filter(node => visited.includes(node.id) || node.id === position);
  const terrain = (x: number, y: number) => {
    const n = Math.abs(x * 31 + y * 17 + map.seed) % 7;
    if (map.actId.includes('frozen')) return n < 3 ? '❄️' : '🏔️';
    if (map.actId.includes('abyssal')) return n < 3 ? '🌊' : '🪨';
    if (map.actId.includes('storm')) return n < 3 ? '🌩️' : '⛰️';
    if (map.actId.includes('solar')) return n < 3 ? '🌻' : '☀️';
    if (map.actId.includes('void')) return n < 3 ? '🌌' : '🪨';
    return n < 3 ? '🌲' : n < 5 ? '🌿' : '⛰️';
  };
  return <div style={{display:'grid', gridTemplateColumns:`repeat(${map.lanes}, minmax(0, 1fr))`, gap:4, padding:8, borderRadius:14, background:'linear-gradient(160deg,#163c39,#243044)', border:'1px solid #78958b'}} aria-label={t('World map')}>
    {nodes.sort((a,b) => b.floor-a.floor || a.lane-b.lane).map(node => {
      const here = position === node.id, open = available.includes(node.id), seen = visited.includes(node.id);
      const scouted = explored.some(origin => Math.abs(origin.floor - node.floor) + Math.abs(origin.lane - node.lane) <= 2);
      const target = questTargets.includes(node.id);
      const wall = (x: number, y: number) => {
        const other = nodes.find(n => n.lane === x && n.floor === y);
        return !!other && !node.next.includes(other.id) && !other.next.includes(node.id);
      };
      const wallStyle = '4px solid #b59b78';
      const known = here || open || seen || scouted || node.type === 'boss';
      const name = t(known ? NODE_LABEL[node.type] : 'Unknown room');
      return <button key={node.id} type="button" disabled={!open} onClick={() => onChoose(node.id)}
        aria-label={here ? t('Current location') : name} title={name}
        style={{gridColumn:node.lane+1, gridRow:map.floors-node.floor+1, minHeight:48, padding:3, borderRadius:8,
          border:here ? '2px solid #ffe18b' : target ? '2px solid #f5ad62' : open ? '2px solid #8debd2' : '1px solid #536e69',
          background:here ? '#76592e' : open ? '#285e55' : seen ? '#334e46' : scouted ? '#304b48' : '#243d3e',
          borderTop:wall(node.lane,node.floor+1) ? wallStyle : undefined,
          borderBottom:wall(node.lane,node.floor-1) ? wallStyle : undefined,
          borderLeft:wall(node.lane-1,node.floor) ? wallStyle : undefined,
          borderRight:wall(node.lane+1,node.floor) ? wallStyle : undefined,
          color:'#fff', opacity:1, cursor:open ? 'pointer' : 'default', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:2}}>
        <span style={{fontSize:20}}>{here ? '📍' : target ? '🏹' : known ? NODE_ICON[node.type] : terrain(node.lane,node.floor)}</span>
        <span style={{fontSize:10, lineHeight:1.15, overflowWrap:'anywhere'}}>{here ? t('Current location') : known ? name : '···'}</span>
      </button>;
    })}
  </div>;
}
