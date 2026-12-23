import { useI18n } from '../i18n.tsx';
import { useEffect, useRef, useState } from 'react';
import '../styles/arena-waiting.css';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';

const API = 'https://legend-of-card.onrender.com';
type Room = { room: string; host: string; revision: number; status: string; players: Record<string, { ready: boolean }> };
type Reply = Partial<Room> & { token?: string; error?: string; left?: boolean };
const key = 'bw4-arena-token';
async function request(path: string, token: string, body?: object, signal?: AbortSignal): Promise<Reply> {
  const response = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: { ...(body ? {'Content-Type':'application/json'} : {}), ...(token ? {Authorization:'Bearer '+token} : {}) }, ...(body ? {body:JSON.stringify(body)} : {}), signal });
  const data = await response.json() as Reply;
  if (!response.ok) throw new Error(data.error || 'Connection failed');
  return data;
}
export function ArenaScreen({onBack}:{onBack:()=>void}) {
  const { t } = useI18n();
  const [room,setRoom] = useState<Room|null>(null);
  const [code,setCode] = useState('');
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const token = useRef('');
  const busyRef = useRef(false);
  const roomRef = useRef<Room|null>(null);
  const alive = useRef(true);
  const update = (r:Room|null) => {roomRef.current=r;setRoom(r);};
  async function session() {
    if(token.current) return token.current;
    const saved=sessionStorage.getItem(key);
    if(saved){token.current=saved;return saved;}
    const r=await request('/session','',{});
    if(!r.token) throw new Error('No session token');
    token.current=r.token;sessionStorage.setItem(key,r.token);return r.token;
  }
  async function action(path:string, body:object) {
    if(busyRef.current)return;
    busyRef.current=true;setBusy(true);setError('');
    try {
      let t=await session();let r:Reply;
      try {r=await request(path,t,body);} catch(e) {
        if(e instanceof Error && e.message==='Invalid session') {
          token.current='';sessionStorage.removeItem(key);t=await session();r=await request(path,t,body);
        } else throw e;
      }
      if(!alive.current)return;
      if(path==='/leave')update(null);
      else if(r.room && r.players)update(r as Room);
    } catch(e){if(alive.current)setError(e instanceof Error?e.message:'Connection failed');}
    finally{busyRef.current=false;if(alive.current)setBusy(false);}
  }
  useEffect(()=>{alive.current=true;return ()=>{alive.current=false;};},[]);
  useEffect(()=>{
    if(!room?.room)return;
    const id=room.room, controller=new AbortController();let stopped=false;
    async function poll(){
      while(!stopped){
        try{
          const current=roomRef.current;if(!current||current.room!==id)break;
          const r=await request('/poll?room='+encodeURIComponent(id)+'&since='+current.revision,token.current,undefined,controller.signal);
          if(!stopped && !busyRef.current && r.room && r.players && r.revision! >= (roomRef.current?.revision??0)){update(r as Room);setError('');}
        }catch(e){
          if(stopped)break;
          setError(e instanceof Error?e.message:'Connection failed');
          if(e instanceof Error && (e.message==='Invalid session'||e.message==='not in room')){update(null);token.current='';sessionStorage.removeItem(key);break;}
          await new Promise(resolve=>setTimeout(resolve,2000));
        }
      }
    }
    void poll();return ()=>{stopped=true;controller.abort();};
  },[room?.room]);
  const leave=async()=>{if(roomRef.current)await action('/leave',{room:roomRef.current.room});};
  const back=()=>{if(roomRef.current){void leave().then(()=>{if(!roomRef.current)onBack();});}else onBack();};
  useEffect(()=>{
    const keydown=(event:KeyboardEvent)=>{if(event.key==='Escape'&&!event.defaultPrevented){event.preventDefault();if(!busyRef.current)back();}};
    window.addEventListener('keydown',keydown);return ()=>window.removeEventListener('keydown',keydown);
  });
  const id=token.current.split('.')[0];
  const players=room?Object.entries(room.players):[];
  return <section className="adv-screen">
    <ScreenHeader title={t("Online Arena")} subtitle={t("Private multiplayer rooms")} onBack={back}/>
    <div className={room ? "arena-waiting" : "fantasy-panel fantasy-panel--gold adv-node-panel"}>
      {error && <p role="alert">{t(error)}</p>}
      {!room ? <>
        <h2>{t("Multiplayer lobby")}</h2>
        <button className="fantasy-btn fantasy-btn--primary" disabled={busy} onClick={()=>void action('/rooms',{})}>{t("Create room")}</button>
        <p><input aria-label={t("Room code")} placeholder={t("Room code")} value={code} maxLength={8} onChange={e=>setCode(e.target.value.toUpperCase().replace(/[^A-F0-9]/g,''))}/></p>
        <button className="fantasy-btn" disabled={busy||code.length!==8} onClick={()=>void action('/join',{room:code})}>{t("Join room")}</button>
      </> : <>
        <h2 className="arena-waiting__title">{t('Room:')} {room.room}</h2><p className="arena-waiting__subtitle">{t("Share this code with your friend.")}</p>
        {players.map(([pid,p])=><p className="arena-waiting__player" key={pid}>{pid===id?t('You'):t('Opponent')} {pid===room.host?' · '+t('Host'):''} — {p.ready?t('Ready'):t('Waiting')}</p>)}
        <p className="arena-waiting__status">{room.status==='ready'?t('Both players ready. Battle integration pending.'):t('Waiting for players / readiness…')}</p>
        <button className="fantasy-btn fantasy-btn--primary" disabled={busy} onClick={()=>void action('/ready',{room:room.room,ready:!room.players[id]?.ready})}>{room.players[id]?.ready?t('Not ready'):t('Ready')}</button>
        <button className="fantasy-btn" disabled={busy} onClick={()=>void leave()}>{t("Leave room")}</button>
      </>}
    </div>
  </section>;
}
