import { useI18n } from '../../i18n.tsx';
import type { ReactElement } from 'react';
import type { AdventureMap } from '../../adventure/types.ts';
import { NODE_ICON, NODE_LABEL } from './nodeInfo.ts';

interface MapViewProps {
  map: AdventureMap;
  available: readonly string[];
  visited: readonly string[];
  onChoose: (nodeId: string) => void;
  position?: string | null;
}

const xOf = (map: AdventureMap, lane: number): number => ((lane + 0.5) / map.lanes) * 100;
const yOf = (map: AdventureMap, floor: number): number => ((map.floors - floor + 0.5) / (map.floors + 1)) * 100;

export function MapView({ map, available, visited, onChoose, position }: MapViewProps): ReactElement {
  const { t } = useI18n();
  const nodes = Object.values(map.nodes);
  return (
    <div className="adv-map" style={{ height: `${(map.floors + 1) * 64}px` }}>
      <svg className="adv-map__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.flatMap((node) => node.next.map((id) => {
          const target = map.nodes[id];
          const walked = visited.includes(node.id) && visited.includes(id);
          return (
            <line key={`${node.id}-${id}`} x1={xOf(map, node.lane)} y1={yOf(map, node.floor)} x2={xOf(map, target.lane)} y2={yOf(map, target.floor)}
              className={walked ? 'adv-map__line adv-map__line--walked' : 'adv-map__line'} vectorEffect="non-scaling-stroke" />
          );
        }))}
      </svg>
      {nodes.map((node) => {
        const isAvailable = available.includes(node.id);
        const isVisited = visited.includes(node.id);
        const state = isAvailable ? 'available' : isVisited ? 'visited' : 'locked';
        const revealed = isVisited || isAvailable || node.type === 'boss';
        return (
          <button key={node.id} type="button" disabled={!isAvailable}
            className={`adv-node adv-node--${revealed ? node.type : 'unknown'} adv-node--${state}`}
            style={{ left: `${xOf(map, node.lane)}%`, top: `${yOf(map, node.floor)}%` }}
            title={`${t(revealed ? NODE_LABEL[node.type] : 'Unknown room')} (floor ${node.floor + 1})`} aria-label={`${t(revealed ? NODE_LABEL[node.type] : 'Unknown room')}, ${t('Floor')} ${node.floor + 1}, ${t(state)}`}
            onClick={() => onChoose(node.id)}>
            <span aria-hidden="true">{position === node.id ? '📍' : revealed ? NODE_ICON[node.type] : '?'}</span>
          </button>
        );
      })}
    </div>
  );
}
