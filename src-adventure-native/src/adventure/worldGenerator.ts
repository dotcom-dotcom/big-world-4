import type { ActConfig, RolledNodeType } from './config.ts';
import type { AdventureMap, MapNode, NodeType } from './types.ts';
import { createRng } from './random.ts';

const SPECIAL=new Set<NodeType>(['elite','rest','shop']);
const ROLL_ORDER:RolledNodeType[]=['combat','event','elite','shop','rest'];
const REQUIRED_LANDMARKS:Partial<Record<NodeType,number>>={combat:1,event:1,treasure:1,elite:1,shop:1,rest:2};

export function generateWorld(seed:number,act:ActConfig):AdventureMap{
 const rng=createRng((seed ^ Math.imul(Number(act.id.match(/\d+/)?.[0]??1),7919))>>>0);
 const lanes=Math.max(5,Math.min(12,Math.floor(act.lanes)));
 const floors=Math.max(7,Math.min(30,Math.floor(act.floors)));
 const id=(floor:number,lane:number)=>'world-'+floor+'-'+lane;
 const center=Math.floor(lanes/2);
 const startId=id(0,center);
 const bossId=id(floors,center);
 const nodes:Record<string,MapNode>={};
 nodes[startId]={id:startId,floor:0,lane:center,type:'rest',next:[]};

 // The map widens by one lane per floor so every visible location is reachable.
 for(let floor=1;floor<floors;floor+=1){
  const minLane=Math.max(0,center-floor);
  const maxLane=Math.min(lanes-1,center+floor);
  for(let lane=minLane;lane<=maxLane;lane+=1){
   const nodeId=id(floor,lane);
   nodes[nodeId]={id:nodeId,floor,lane,type:'combat',next:[]};
  }
 }
 nodes[bossId]={id:bossId,floor:floors,lane:center,type:'boss',next:[]};

 // Each room has up to three exits: forward-left, forward, forward-right.
 for(const node of Object.values(nodes)){
  if(node.id===bossId)continue;
  if(node.floor===floors-1){node.next=[bossId];continue;}
  const nextFloor=node.floor+1;
  node.next=[node.lane-1,node.lane,node.lane+1]
   .filter(lane=>lane>=0&&lane<lanes)
   .map(lane=>id(nextFloor,lane))
   .filter(nextId=>Boolean(nodes[nextId]));
 }

 // Keep a branching route network, not a fully connected grid. Preserve at least
 // one incoming edge per room and one outgoing edge per room.
 for(let floor=0;floor<floors-1;floor+=1){
  const row=Object.values(nodes).filter(node=>node.floor===floor);
  const nextRow=Object.values(nodes).filter(node=>node.floor===floor+1);
  const incoming=new Map(nextRow.map(node=>[node.id,row.filter(parent=>parent.next.includes(node.id)).length]));
  const edges=row.flatMap(node=>node.next.map(target=>({node,target,order:rng()}))).sort((a,b)=>a.order-b.order);
  for(const {node,target} of edges){
   if(node.next.length<=1||(incoming.get(target)??0)<=1)continue;
   if(node.next.length>2||rng()<0.48){
    node.next=node.next.filter(id=>id!==target);
    incoming.set(target,(incoming.get(target)??0)-1);
   }
  }
 }


 // Allow wider forward choices without allowing travel to an earlier floor.
 for(const node of Object.values(nodes)){
  if(node.floor===0||node.floor>=floors-1)continue;
  const options=[-2,2].map(delta=>id(node.floor+1,node.lane+delta)).filter(target=>Boolean(nodes[target])&&!node.next.includes(target));
  for(const target of options)if(rng()<0.42)node.next.push(target);
 }

 const adjacentTo=(node:MapNode):MapNode[]=>[
  ...node.next.map(nextId=>nodes[nextId]).filter((value):value is MapNode=>Boolean(value)),
  ...Object.values(nodes).filter(other=>other.next.includes(node.id)),
 ];
 const weightedType=(node:MapNode):NodeType=>{
  const adjacent=adjacentTo(node);
  const eligible=ROLL_ORDER.filter(type=>act.weights[type]>0&&node.floor>=(act.minFloor[type]??0)&&!(SPECIAL.has(type)&&adjacent.some(other=>other.type===type)));
  const total=eligible.reduce((sum,type)=>sum+act.weights[type],0);
  if(total<=0)return 'combat';
  let roll=rng()*total;
  for(const type of eligible){roll-=act.weights[type];if(roll<0)return type;}
  return 'combat';
 };

 const treasureFloor=Math.max(1,Math.min(floors-2,Math.floor(act.treasureFloor)));
 const treasureMin=Math.max(0,center-treasureFloor);
 const treasureMax=Math.min(lanes-1,center+treasureFloor);
 const treasureLane=treasureMin+Math.floor(rng()*(treasureMax-treasureMin+1));
 for(const node of Object.values(nodes).sort((a,b)=>a.floor-b.floor||a.lane-b.lane)){
  if(node.id===bossId||node.id===startId)continue;
  node.type=node.floor===treasureFloor&&node.lane===treasureLane?'treasure':weightedType(node);
 }

 const minimums:Partial<Record<NodeType,number>>={...REQUIRED_LANDMARKS,...act.required};
 for(const [rawType,needed] of Object.entries(minimums)){
  const type=rawType as NodeType;
  if(!needed||type==='boss')continue;
  let current=Object.values(nodes).filter(node=>node.type===type).length;
  while(current<needed){
   const candidates=Object.values(nodes).filter(node=>
    node.type==='combat'&&node.floor>0&&node.floor<floors&&node.floor>=(act.minFloor[type]??0)&&
    !(type==='treasure'&&node.floor!==treasureFloor)&&
    !(type!=='treasure'&&node.floor===treasureFloor&&node.lane===treasureLane)&&
    !(SPECIAL.has(type)&&adjacentTo(node).some(other=>other.type===type))
   );
   if(!candidates.length)throw new Error('Unable to place required '+type+' landmark in '+act.id+'.');
   candidates[Math.floor(rng()*candidates.length)].type=type;
   current+=1;
  }
 }
 // Quiet stretches replace ordinary fights, never landmarks or the opening floor.
 // Keep routes intact; a quiet road costs no HP and grants no rewards.
 for(const node of Object.values(nodes)){
  if(node.type==='combat'&&node.floor>1&&node.floor<floors-1&&rng()<0.28)node.type='empty';
 }
 return {seed,actId:act.id,floors,lanes,nodes,startNodeIds:[startId],bossNodeId:bossId};
}
