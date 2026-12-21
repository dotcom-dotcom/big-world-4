import type { ActConfig, RolledNodeType } from './config.ts';
import type { AdventureMap, MapNode, NodeType } from './types.ts';
import { createRng } from './random.ts';

const SPECIAL = new Set<NodeType>(['elite', 'rest', 'shop']);
const ROLL_ORDER: RolledNodeType[] = ['combat', 'event', 'elite', 'shop', 'rest'];
const REQUIRED_LANDMARKS: Partial<Record<NodeType, number>> = {
  combat: 1,
  event: 1,
  treasure: 1,
  elite: 1,
  shop: 1,
  rest: 2,
};

/** A walkable two-dimensional region. Edges are stored once; travel is bidirectional. */
export function generateWorld(seed: number, act: ActConfig): AdventureMap {
  const rng = createRng((seed ^ Math.imul(Number(act.id.match(/\\d+/)?.[0] ?? 1), 7919)) >>> 0);
  // Later acts intentionally grow: Act VI has 19 regular floors, not 11.
  const lanes = Math.max(5, Math.min(12, Math.floor(act.lanes)));
  const floors = Math.max(7, Math.min(30, Math.floor(act.floors)));
  const id = (y: number, x: number) => `world-${y}-${x}`;
  const nodes: Record<string, MapNode> = {};
  const center = Math.floor(lanes / 2);
  const start = id(0, center);
  const boss = id(floors, center);
  const treasureFloor = Math.max(1, Math.min(floors - 2, Math.floor(act.treasureFloor)));
  const treasureLane = Math.floor(rng() * lanes);

  // Build a connected grid first. Walls are carved only after node types are assigned.
  for (let y = 0; y < floors; y += 1) {
    for (let x = 0; x < lanes; x += 1) {
      const next: string[] = [];
      if (x + 1 < lanes) next.push(id(y, x + 1));
      if (y + 1 < floors) next.push(id(y + 1, x));
      nodes[id(y, x)] = { id: id(y, x), floor: y, lane: x, type: 'combat', next };
    }
  }
  nodes[boss] = { id: boss, floor: floors, lane: center, type: 'boss', next: [] };

  const adjacentTo = (node: MapNode): MapNode[] => [
    ...node.next.map((nextId) => nodes[nextId]).filter((value): value is MapNode => Boolean(value)),
    ...Object.values(nodes).filter((other) => other.next.includes(node.id)),
  ];

  const weightedType = (node: MapNode): NodeType => {
    const adjacent = adjacentTo(node);
    const eligible = ROLL_ORDER.filter((type) =>
      act.weights[type] > 0 &&
      node.floor >= (act.minFloor[type] ?? 0) &&
      !(SPECIAL.has(type) && adjacent.some((other) => other.type === type))
    );
    const total = eligible.reduce((sum, type) => sum + act.weights[type], 0);
    if (total <= 0) return 'combat';
    let roll = rng() * total;
    for (const type of eligible) {
      roll -= act.weights[type];
      if (roll < 0) return type;
    }
    return 'combat';
  };

  // Assign in floor order so special-node spacing is deterministic.
  for (const node of Object.values(nodes).sort((a, b) => a.floor - b.floor || a.lane - b.lane)) {
    if (node.id === boss) continue;
    if (node.id === start) {
      node.type = 'rest';
    } else if (node.floor === 0) {
      node.type = 'combat';
    } else if (node.floor === treasureFloor && node.lane === treasureLane) {
      node.type = 'treasure';
    } else {
      node.type = weightedType(node);
    }
  }

  // Keep each generated region useful even when its random rolls are unlucky.
  const minimums: Partial<Record<NodeType, number>> = {
    ...REQUIRED_LANDMARKS,
    ...act.required,
  };
  for (const [rawType, needed] of Object.entries(minimums)) {
    const type = rawType as NodeType;
    if (!needed || type === 'boss') continue;
    let current = Object.values(nodes).filter((node) => node.type === type).length;
    while (current < needed) {
      const candidates = Object.values(nodes).filter((node) =>
        node.type === 'combat' &&
        node.floor > 0 &&
        node.floor < floors &&
        node.floor >= (act.minFloor[type] ?? 0) &&
        !(type === 'treasure' && node.floor !== treasureFloor) &&
        !(type !== 'treasure' && node.floor === treasureFloor && node.lane === treasureLane) &&
        !(SPECIAL.has(type) && adjacentTo(node).some((other) => other.type === type))
      );
      if (candidates.length === 0) {
        throw new Error(`Unable to place required ${type} landmark in ${act.id}.`);
      }
      candidates[Math.floor(rng() * candidates.length)].type = type;
      current += 1;
    }
  }

  // Close passages to create walls, but never disconnect the walkable world.
  const reachable = (from: string, to: string): boolean => {
    const seen = new Set<string>([from]);
    const queue = [from];
    for (let i = 0; i < queue.length; i += 1) {
      const current = queue[i];
      if (current === to) return true;
      const adjacent = [
        ...nodes[current].next,
        ...Object.values(nodes).filter((node) => node.next.includes(current)).map((node) => node.id),
      ];
      for (const next of adjacent) {
        if (!seen.has(next)) {
          seen.add(next);
          queue.push(next);
        }
      }
    }
    return false;
  };

  for (const node of Object.values(nodes)) {
    if (node.id === start || node.id === boss) continue;
    for (const target of [...node.next]) {
      if (target === boss || rng() >= 0.28) continue;
      const previous = node.next;
      node.next = previous.filter((targetId) => targetId !== target);
      if (!reachable(node.id, target)) node.next = previous;
    }
  }

  return {
    seed,
    actId: act.id,
    floors,
    lanes,
    nodes,
    startNodeIds: [start],
    bossNodeId: boss,
  };
}
