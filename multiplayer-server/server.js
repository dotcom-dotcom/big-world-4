// Standalone room transport. Battle rules and client integration are separate.
import http from 'node:http';
import { randomBytes, createHmac, timingSafeEqual } from 'node:crypto';
const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_SERVICE_ROLE_KEY, secret=process.env.SESSION_SECRET;
if(!url || !key || !secret || secret.length<32) { console.error('Missing SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY or SESSION_SECRET (32+ chars)'); process.exit(1); }
const sign=s=>createHmac('sha256',secret).update(s).digest('hex');
const token=()=>{const id=randomBytes(16).toString('hex');return id+'.'+sign(id)};
function identity(t){if(typeof t!=='string')return null;const [id,sig,...rest]=t.split('.');if(rest.length||!/^([a-f0-9]{32})$/.test(id||'')||!/^([a-f0-9]{64})$/.test(sig||''))return null;return timingSafeEqual(Buffer.from(sig),Buffer.from(sign(id)))?id:null;}
const origin=process.env.CLIENT_ORIGIN||'https://big-world-4.onrender.com';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function rpc(action,id,payload){const r=await fetch(url+'/rest/v1/rpc/bw_multiplayer_action',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({p_action:action,p_player:id,p_payload:payload}),signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('Database request failed: '+r.status);return r.json();}
const server=http.createServer(async(req,res)=>{
 const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET, POST, OPTIONS'});res.end(JSON.stringify(data));};
 if(req.method==='OPTIONS')return send(200,{});
 const u=new URL(req.url,'http://localhost');
 if(u.pathname==='/' && req.method==='GET'){res.writeHead(302,{'Location':origin,'Cache-Control':'no-store'});return res.end();}
 if(u.pathname==='/health')return send(200,{ok:true});
 if(req.headers.origin && req.headers.origin!==origin)return send(403,{error:'Origin not allowed'});
 if(u.pathname==='/session'&&req.method==='POST')return send(200,{token:token()});
 const id=identity((req.headers.authorization||'').replace(/^Bearer /,''));
 if(!id)return send(401,{error:'Invalid session'});
 try{
  if(u.pathname==='/poll'&&req.method==='GET'){
   const room=u.searchParams.get('room'), since=Number(u.searchParams.get('since')||0);
   for(let i=0;i<20;i++){const result=await rpc('read',id,{room});if(result.error)return send(400,result);if(result.revision!==since||i===19)return send(200,result);await sleep(1000);if(res.destroyed)return;}
  }else if(req.method==='POST'&&['/rooms','/join','/ready','/leave','/queue','/cancel'].includes(u.pathname)){
   let body='';for await(const chunk of req){body+=chunk;if(body.length>4096)return send(413,{error:'Too large'});}
   let payload;try{payload=JSON.parse(body||'{}')}catch{return send(400,{error:'Invalid JSON'})}
   if(!payload||typeof payload!=='object'||Array.isArray(payload))return send(400,{error:'Invalid payload'});
   const result=await rpc(u.pathname.slice(1),id,payload);return send(result.error?400:200,result);
  }else return send(404,{error:'Not found'});
 }catch(e){console.error(e.message);if(!res.headersSent)send(503,{error:'Backend unavailable'});}
});
server.listen(process.env.PORT||3000);
