-- Prototype room transport; run in Supabase SQL Editor.
create table if not exists public.bw_transport_state(id integer primary key check(id=1), data jsonb not null);
insert into public.bw_transport_state values(1,'{"rooms":{},"queue":{}}') on conflict do nothing;
alter table public.bw_transport_state enable row level security;
revoke all on public.bw_transport_state from anon, authenticated;
create or replace function public.bw_multiplayer_action(p_action text,p_player text,p_payload jsonb)
returns jsonb language plpgsql security definer set search_path=public as $$
declare s jsonb; r jsonb; rid text; code text; k text; other text; m text; sub text; n bigint;
begin
 if p_player !~ '^[a-f0-9]{32}$' then return '{"error":"invalid player"}'; end if;
 select data into s from bw_transport_state where id=1 for update;
 n:=(extract(epoch from clock_timestamp())*1000)::bigint;
 rid:=upper(coalesce(p_payload->>'room',''));
 if p_action='rooms' then
 code:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
 r:=jsonb_build_object('host',p_player,'revision',1,'status','waiting','players',jsonb_build_object(p_player,jsonb_build_object('ready',false)));
 rid:=code;
 elsif p_action='join' then
 r:=s->'rooms'->rid;
 if r is null or r->>'status'<>'waiting' then return '{"error":"room unavailable"}'; end if;
 if not(r->'players' ? p_player) and (select count(*) from jsonb_object_keys(r->'players'))>=2 then return '{"error":"room full"}'; end if;
 r:=jsonb_set(r,array['players',p_player],'{"ready":false}');
 r:=jsonb_set(r,'{revision}',to_jsonb((r->>'revision')::int+1));
 elsif p_action in ('read','ready','leave') then
 r:=s->'rooms'->rid;
 if r is null or not(r->'players' ? p_player) then return '{"error":"not in room"}'; end if;
 if p_action='read' then return r || jsonb_build_object('room',rid); end if;
 if p_action='ready' then
 r:=jsonb_set(r,array['players',p_player,'ready'],to_jsonb(coalesce((p_payload->>'ready')::boolean,false)));
 if (select count(*) from jsonb_each(r->'players') where value->>'ready'='true')=2 then r:=jsonb_set(r,'{status}','"ready"'); else r:=jsonb_set(r,'{status}','"waiting"'); end if;
 else
 r:=jsonb_set(r,'{players}',(r->'players')-p_player);
 if r->'players'='{}'::jsonb then s:=s #- array['rooms',rid]; update bw_transport_state set data=s where id=1; return '{"left":true}'; end if;
 if r->>'host'=p_player then select key into k from jsonb_each(r->'players') limit 1; r:=jsonb_set(r,'{host}',to_jsonb(k)); end if;
 r:=jsonb_set(r,'{status}','"waiting"');
 end if;
 r:=jsonb_set(r,'{revision}',to_jsonb((r->>'revision')::int+1));
 elsif p_action='queue' then
 m:=coalesce(p_payload->>'mode','normal'); sub:=coalesce(p_payload->>'subject','all');
 if length(m)>40 or length(sub)>40 then return '{"error":"invalid queue"}'; end if;
 select key into other from jsonb_each(s->'queue') where key<>p_player and value->>'mode'=m and value->>'subject'=sub and (value->>'at')::bigint>n-60000 limit 1;
 if other is null then
 s:=jsonb_set(s,array['queue',p_player],jsonb_build_object('mode',m,'subject',sub,'at',n));
 update bw_transport_state set data=s where id=1; return '{"queued":true}';
 end if;
 rid:=upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
 r:=jsonb_build_object('host',other,'revision',1,'status','waiting','players',jsonb_build_object(other,jsonb_build_object('ready',false),p_player,jsonb_build_object('ready',false)));
 s:=s #- array['queue',other] #- array['queue',p_player];
 elsif p_action='cancel' then
 s:=s #- array['queue',p_player]; update bw_transport_state set data=s where id=1; return '{"cancelled":true}';
 else return '{"error":"unknown action"}'; end if;
 s:=jsonb_set(s,array['rooms',rid],r);
 update bw_transport_state set data=s where id=1;
 return r || jsonb_build_object('room',rid);
end $$;
revoke all on function public.bw_multiplayer_action(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.bw_multiplayer_action(text,text,jsonb) to service_role;
