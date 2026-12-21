import type { ActConfig } from './config.ts';
import type { AdventureMap, MapNode, NodeType } from './types.ts';
import { createRng } from './random.ts';

/** A walkable two-dimensional region. Edges are stored once; travel is bidirectional. */
export function generateWorld(seed: number, act: ActConfig): AdventureMap {
  const rng = createRng((seed ^ Math.imul(Number(act.id.match(/\d+/)?.[0] ?? 1), 7919)) >>> 0);
  const lanes = Math.max(5, act.lanes), floors = Math.max(7, Math.min(11, act.floors));
  const id = (y: number, x: number) => `world-${y}-${x}`;
  const nodes: Record<string, MapNode> = {};
  const center = Math.floor(lanes / 2);
  const start = id(0, center), boss = id(floors, center);
  const roll = (): NodeType => {
    const n = rng();
    return n < .28 ? 'event' : n < .43 ? 'treasure' : n < .55 ? 'shop' : n < .68 ? 'rest' : n < .82 ? 'elite' : 'combat';
  };
  for (let y = 0; y < floors; y++) for (let x = 0; x < lanes; x++) {
    const next: string[] = [];
    if (x + 1 < lanes) next.push(id(y, x + 1));
    if (y + 1 < floors) next.push(id(y + 1, x));
    if (y === floors - 1 && x === center) next.push(boss);
    nodes[id(y,x)] = { id: id(y,x), floor: y, lane: x, type: id(y,x) === start ? 'rest' : roll(), next };
  }
  nodes[boss] = { id: boss, floor: floors, lane: center, type: 'boss', next: [] };
  // Ensure a useful spread of landmarks in every region.
  const landmarks: NodeType[] = ['event','shop','treasure','elite','rest','combat'];
  const candidates = Object.values(nodes).filter(n => n.id !== start && n.id !== boss);
  for (const type of landmarks) {
    const index = Math.floor(rng() * candidates.length);
    const node = candidates.splice(index, 1)[0];
    if (node) node.type = type;
  }
  return { seed, actId: act.id, floors, lanes, nodes, startNodeIds: [start], bossNodeId: boss };
}
