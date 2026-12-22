import { useI18n } from '../../i18n.tsx';
import { type ReactElement } from 'react';
import type { AdventureMap } from '../../adventure/types.ts';
import { NODE_ICON, NODE_LABEL } from './nodeInfo.ts';

interface MapViewProps {
 map:AdventureMap;available:readonly string[];visited:readonly string[];position?:string|null;
 questTargets?:readonly string[];onChoose:(nodeId:string)=>void;
}

export function MapView({map,available,visited,position,questTargets=[],onChoose}:MapViewProps):ReactElement{
 const {t}=useI18n();
 const nodes=Object.values(map.nodes);
 const ordered=[...nodes].sort((a,b)=>b.floor-a.floor||a.lane-b.lane);
 const explored=nodes.filter(node=>visited.includes(node.id)||node.id===position);
 const terrain=(x:number,y:number)=>{
  const n=Math.abs(x*31+y*17+map.seed)%7;
  if(map.actId.includes('frozen'))return n<3?'❄️':'🏔️';
  if(map.actId.includes('abyssal'))return n<3?'🌊':'🪨';
  if(map.actId.includes('storm'))return n<3?'🌩️':'⛰️';
  if(map.actId.includes('solar'))return n<3?'🌻':'☀️';
  if(map.actId.includes('void'))return n<3?'🌌':'🪨';
  return n<3?'🌲':n<5?'🌿':'⛰️';
 };
 return <div style={{display:'flex',flexDirection:'column',gap:12}}>
  <div className="fantasy-panel" style={{display:'flex',flexWrap:'wrap',gap:8,alignItems:'center'}}>
   <strong>{t('Choose a connected path')}</strong>
   {available.map(id=>{const node=map.nodes[id]; if(!node)return null;
    return <button key={id} type="button" className="fantasy-btn fantasy-btn--primary" onClick={()=>onChoose(id)}>
      {NODE_ICON[node.type]} {t(NODE_LABEL[node.type])} · {node.lane+1}
    </button>;
   })}
  </div>
  <div style={{display:'grid',position:'relative',gridTemplateColumns:'repeat('+map.lanes+',minmax(0,1fr))',gridTemplateRows:'repeat('+(map.floors+1)+',minmax(64px,auto))',gap:0,padding:0,borderRadius:14,background:'linear-gradient(160deg,#163c39,#243044)',border:'1px solid #78958b',overflow:'hidden'}} aria-label={t('World map')}>
  <svg aria-hidden="true" viewBox={'0 0 '+map.lanes+' '+(map.floors+1)} preserveAspectRatio="none" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:0,pointerEvents:'none'}}>
   {ordered.map(node=>node.next.map(nextId=>{
    const next=map.nodes[nextId];if(!next)return null;
    const travelled=visited.includes(node.id)||node.id===position;
    return <line key={node.id+'-'+nextId} x1={node.lane+0.5} y1={map.floors-node.floor+0.5} x2={next.lane+0.5} y2={map.floors-next.floor+0.5} stroke={node.id===position&&available.includes(nextId)?'#ffe18b':travelled?'#8f9c94':'#a9cabc'} strokeWidth={node.id===position&&available.includes(nextId)?0.10:0.045} strokeLinecap="round" opacity={node.id===position&&available.includes(nextId)?1:0.42}/>;
   }))}
  </svg>
  {ordered.map(node=>{
   const here=position===node.id;
   const open=available.includes(node.id);
   const seen=visited.includes(node.id);
   const scouted=explored.some(origin=>Math.abs(origin.floor-node.floor)+Math.abs(origin.lane-node.lane)<=2);
   const target=questTargets.includes(node.id)&&!seen;
   const known=here||open||scouted||node.type==='boss';
   const name=t(seen?'Completed location':known?NODE_LABEL[node.type]:'Unknown room');
   const icon=here?'📍':seen?'':target?'🏹':known?NODE_ICON[node.type]:terrain(node.lane,node.floor);
   const label=here?t('Current location'):seen?'':open?name:known?name:'···';
   if(seen&&!here)return <span key={node.id} aria-hidden="true" style={{gridColumn:node.lane+1,gridRow:map.floors-node.floor+1,minHeight:60,pointerEvents:'none'}} />;
   return <button key={node.id} type="button" data-available={open} disabled={!open} onClick={()=>onChoose(node.id)} aria-label={here?t('Current location'):name} title={name}
    style={{gridColumn:node.lane+1,gridRow:map.floors-node.floor+1,minHeight:54,margin:3,padding:2,borderRadius:8,position:'relative',zIndex:1,
     border:here?'2px solid #ffe18b':target?'2px solid #f5ad62':open?'2px solid #8debd2':seen?'1px solid #78988b':'1px solid #536e69',
     background:here?'#76592e':open?'#285e55':seen?'#334e46':scouted?'#304b48':'#243d3e',color:'#fff',opacity:seen&&!here?0.82:1,
     cursor:open?'pointer':'default',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:2}}>
    <span style={{fontSize:20,fontWeight:900}}>{icon}</span>
    <span style={{fontSize:10,lineHeight:1.15,overflowWrap:'anywhere'}}>{label}</span>
   </button>;
  })}
 </div></div>;
}
