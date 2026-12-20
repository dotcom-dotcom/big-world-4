import { EnemyPortrait } from './EnemyPortrait.tsx';
import './battle-scene.css';
import { createPortal } from 'react-dom';
import { useI18n } from '../../i18n.tsx';
import { useEffect, useRef, useState, type ReactElement, type CSSProperties } from 'react';
import { cardDefinitionsV1 } from '../../data/cardCatalogue.ts';
import { CardArtwork } from '../cards/CardArtwork.tsx';
import { getCurrentEnemyIntent } from '../../engine/combat/battleEngine.ts';
import type { CardDefinitionV1, EnemyDefinitionV1 } from '../../types/cardEffects.ts';
import type { BattleState, CombatantState } from '../../types/combat.ts';
import type { Session } from '../../adventure/session.ts';
import { canPlay } from '../../adventure/session.ts';

interface BattleViewProps {
  session: Extract<Session, { kind: 'battle' }>;
  battle: BattleState;
  enemy: EnemyDefinitionV1;
  log: readonly string[];
  notice: string;
  onPlay: (cardId: string) => void;
  onEndTurn: () => void;
  onLeave: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  burn: '🔥 Burn', poison: '☠️ Poison', freeze: '❄️ Freeze', stun: '💫 Stun', weak: '🥀 Weak', vulnerable: '🎯 Vulnerable',
  shield: '🛡️ Shield', regeneration: '💚 Regen', strength: '💪 Strength', silence: '🤫 Silence',
};

// Layered elemental scenery, centered on the summoned card.
export function SummonElement({ element }: { element: string }): ReactElement {
  const leaves = [[90,120,-35],[490,100,40],[65,290,30],[510,310,-40],[130,460,65],[460,480,-60],[210,65,15],[390,540,25]];
  const stones = [[105,150,42],[480,130,52],[70,320,35],[510,340,43],[145,475,48],[450,485,32]];
  const drops = [[100,130],[480,100],[70,260],[520,260],[130,440],[460,460],[200,70],[400,520],[75,390],[525,390]];
  return <svg className={`adv-element-scene adv-element-scene--${element}`} viewBox="0 0 600 600" aria-hidden="true">
    {/* Small elemental fragments follow an elliptical orbit around the card. */}
    {Array.from({ length: 18 }, (_, n) => {
      const angle = n * Math.PI * 2 / 18;
      const x = 300 + Math.cos(angle) * (220 + n % 3 * 13);
      const y = 300 + Math.sin(angle) * (255 + n % 3 * 9);
      const colors: Record<string, string> = { lightning:'#c5b8ff', fire:'#ffad63', nature:'#a9df8b', water:'#8cdeed', earth:'#d5ae84', light:'#f6dfa0', dark:'#c3a0ed' };
      return <g key={'spark'+n} transform={`translate(${x} ${y}) rotate(${n * 20})`}>
        <g className="adv-element-mote" style={{'--n':n, '--mote-color':colors[element] || '#ffffff'} as CSSProperties}>
          <path d="M0 -9 Q2 -2 6 0 Q2 2 0 9 Q-2 2 -6 0 Q-2 -2 0 -9Z" fill="currentColor"/>
        </g>
      </g>;
    })}
    {/* Fine, broken orbital trails frame the artwork rather than the screen. */}
    <g className="summon-orbits" fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="300" cy="300" rx="238" ry="267" strokeDasharray="95 30 12 36 48 80" />
      <ellipse cx="300" cy="300" rx="259" ry="281" strokeDasharray="18 65 65 100" opacity=".65" />
    </g>
    {element === 'lightning' && <>
      {[0,1,2,3].map((n) => <g key={n} className="summon-bolt" style={{'--n':n} as CSSProperties} transform={`rotate(${n*82-25} 300 300)`}>
        <path d="M75 20 165 125 142 135 248 238 219 245 360 365 326 290 352 284 240 172 260 160 150 65" fill="none" stroke="#8265ff" strokeWidth="17" strokeLinejoin="round" opacity=".55"/>
        <path d="M75 20 165 125 142 135 248 238 219 245 360 365 326 290 352 284 240 172 260 160 150 65" fill="none" stroke="#f5f6ff" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m165 125-50 18 18 30-62 20m177 45 53-36 17 12 55-50" fill="none" stroke="#d5c8ff" strokeWidth="3"/>
      </g>)}
    </>}
    {element === 'fire' && <>
      {[0,1,2,3,4,5].map(n => <g key={n} className="summon-flame" style={{'--n':n} as CSSProperties} transform={`translate(${125+n*70} 510)`}>
        <path d="M-28 0C-45-40-10-55-18-95 4-79 5-56 12-49 26-72 18-95 27-115 55-66 52-25 27 0Z" fill="#ff6327" opacity=".85"/>
        <path d="M-13 0C-22-24 0-38 2-65 21-39 29-18 14 0Z" fill="#ffd979"/>
      </g>)}
    </>}
    {element === 'nature' && leaves.map(([x,y,a],n) => <g key={n} transform={`translate(${x} ${y}) rotate(${a})`}><g className="summon-leaf" style={{'--n':n} as CSSProperties}>
      <path d="M0 0C-32-22-20-54 14-67 34-36 24-9 0 0Z" fill="#83d95d" stroke="#caff9a" strokeWidth="2"/>
      <path d="M0 0 13-56M5-21-12-33m18 5 15-9" fill="none" stroke="#386d36" strokeWidth="2"/>
    </g></g>)}
    {element === 'water' && drops.map(([x,y],n) => <g key={n} transform={`translate(${x} ${y})`}><g className="summon-dew" style={{'--n':n} as CSSProperties}>
      <path d="M0-25C-5-13-18 1-18 12a18 18 0 0 0 36 0C18 1 5-13 0-25Z" fill="#54d9ff" fillOpacity=".8" stroke="#d5fbff" strokeWidth="2"/>
      <path d="M-9 3q-8 12 3 18" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      <path d="m17-15 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z" fill="white"/>
    </g></g>)}
    {element === 'earth' && stones.map(([x,y,z],n) => <g key={n} transform={`translate(${x} ${y}) scale(${z/40})`}><g className="summon-stone" style={{'--n':n} as CSSProperties}>
      <path d="m-30-13 20-20 35 7 12 27-16 30-37 3-20-22Z" fill="#9c714b" stroke="#f0c58b" strokeWidth="2"/>
      <path d="m-30-13 30 8 25-21-12 33 24-6-16 30-8-24-29 28 16-40Z" fill="#684b39"/>
      <path d="m-30-13 20-20 35 7-25 21Z" fill="#d6ab76"/>
    </g></g>)}
    {element === 'light' && [0,1,2,3,4,5,6].map(n => <path key={n} className="summon-halo" style={{'--n':n} as CSSProperties} d={`M${100+n*60} 0 L${135+n*55} 0 L${370+n*18} 520 L${290+n*18} 520Z`} fill="#fff3b2" />)}
    {element === 'dark' && [0,1,2,3,4,5].map(n => <path key={n} className="summon-shadow" style={{'--n':n} as CSSProperties} d={`M${n*100} 600 Q${n*100-80} 380 ${n*100+45} 280 Q${n*100+5} 430 ${n*100+120} 600Z`} fill="#301a4e" />)}
  </svg>;
}

function Statuses({ who }: { who: CombatantState }): ReactElement {
  const { t } = useI18n();
  const entries = Object.entries(who.statuses).filter(([, value]) => value !== undefined);
  if (entries.length === 0) return <div className="adv-statuses adv-statuses--empty">{t('No status effects')}</div>;
  return (
    <div className="adv-statuses">
      {entries.map(([name, value]) => (
        <span key={name} className="adv-chip" title={`${name}: ${value?.stacks}${value?.durationTurns ? `, ${value.durationTurns} turn(s) left` : ''}`}>
          {t(STATUS_LABEL[name] ?? name)} {value?.stacks}{value?.durationTurns ? ` · ${value.durationTurns}t` : ''}
        </span>
      ))}
    </div>
  );
}

function Bar({ value, max, kind }: { value: number; max: number; kind: 'enemy' | 'player' }): ReactElement {
  const [trail, setTrail] = useState(value);
  const previous = useRef(value);
  useEffect(() => {
    const old = previous.current;
    previous.current = value;
    if (old <= value) { setTrail(value); return; }
    setTrail(old);
    const timer = window.setTimeout(() => setTrail(value), 400);
    return () => window.clearTimeout(timer);
  }, [value]);
  const percent = (n: number) => max > 0 ? Math.max(0, Math.min(100, n / max * 100)) : 0;
  const ratio = percent(value);
  const color = ratio <= 25 ? '#ef4444' : ratio <= 50 ? '#fbbf24' : kind === 'enemy' ? '#ef5555' : '#32d583';
  return (
    <div className="adv-health" style={{width:'100%',maxWidth:560,margin:'10px auto',display:'block',position:'relative',zIndex:2}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',color:'#fff',fontWeight:800,fontSize:16,textShadow:'0 1px 3px #000',marginBottom:5}}>
        <span>{kind === 'enemy' ? '❤️ Enemy HP' : '❤️ Player HP'}</span><span>{value} / {max}</span>
      </div>
      <div role="progressbar" aria-label={kind === 'enemy' ? 'Enemy HP' : 'Player HP'} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}
        style={{position:'relative',display:'block',height:24,width:'100%',boxSizing:'border-box',overflow:'hidden',border:'2px solid #f2d9a4',borderRadius:8,background:'#20232d',boxShadow:'0 2px 6px #0008'}}>
        <div style={{position:'absolute',left:0,top:0,bottom:0,width:percent(trail)+'%',background:'#ffe0a0',transition:'width .35s'}} />
        <div style={{position:'absolute',left:0,top:0,bottom:0,width:ratio+'%',background:'linear-gradient(180deg, #ffffff55, transparent), '+color,transition:'width .2s',borderRadius:5}} />
      </div>
    </div>
  );
}

export function BattleView({ session, battle, enemy, log, notice, onPlay, onEndTurn, onLeave }: BattleViewProps): ReactElement {
  const { t } = useI18n();
  const [castingCard, setCastingCard] = useState<CardDefinitionV1 | null>(null);
  const playTimer = useRef<number | null>(null);
  useEffect(() => () => { if (playTimer.current !== null) window.clearTimeout(playTimer.current); }, []);
  useEffect(() => {
    if (!castingCard) return undefined;
    const timeout = window.setTimeout(() => setCastingCard(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [castingCard]);

  // Combat feedback follows the actual resolved state, including enemy turns.
  const previous = useRef({ enemy: battle.enemy.hp, player: battle.player.hp, enemyBlock: battle.enemy.block, playerBlock: battle.player.block });
  const [impacts, setImpacts] = useState<{ side: 'enemy' | 'player'; amount: number; kind: 'damage' | 'heal' | 'block'; key: number }[]>([]);
  const impactId = useRef(0);
  useEffect(() => {
    const before = previous.current;
    const after = { enemy: battle.enemy.hp, player: battle.player.hp, enemyBlock: battle.enemy.block, playerBlock: battle.player.block };
    const next: typeof impacts = [];
    for (const side of ['enemy', 'player'] as const) {
      const delta = after[side] - before[side];
      const block = after[side === 'enemy' ? 'enemyBlock' : 'playerBlock'] - before[side === 'enemy' ? 'enemyBlock' : 'playerBlock'];
      if (delta) next.push({ side, amount: Math.abs(delta), kind: delta < 0 ? 'damage' : 'heal', key: ++impactId.current });
      if (block > 0) next.push({ side, amount: block, kind: 'block', key: ++impactId.current });
    }
    previous.current = after;
    if (next.length) setImpacts(next);
  }, [battle]);
  useEffect(() => {
    if (!impacts.length) return;
    const timer = window.setTimeout(() => setImpacts([]), 1800);
    return () => window.clearTimeout(timer);
  }, [impacts]);
  const impactView = (side: 'enemy' | 'player') => impacts.filter(hit => hit.side === side).map(hit => (
    <span key={hit.key} className={`adv-impact adv-impact--${hit.kind}`} aria-hidden="true">
      {hit.kind === 'damage' ? '−' : '+'}{hit.amount}{hit.kind === 'block' ? ' 🛡' : ''}
    </span>
  ));

  const intent = getCurrentEnemyIntent(battle, enemy);
  const attackTotal = intent.effects.reduce((sum, effect) => sum + (effect.kind === 'damage' ? effect.amount * effect.hits : 0), 0);
  const over = battle.result !== undefined;
  const locked = over || battle.playerActionSkipped || castingCard !== null;

  const playCardWithAnimation = (card: CardDefinitionV1): void => {
    if (castingCard !== null) return;
    setCastingCard(card);
    // Resolve after the cinematic, so a lethal hit cannot unmount the effect.
    playTimer.current = window.setTimeout(() => { playTimer.current = null; onPlay(card.id); }, 1950);
  };

  return (
    <div className="adv-battle adv-battle--cinematic">
      <section className={`fantasy-panel adv-enemy ${impacts.some(hit => hit.side === 'enemy' && hit.kind === 'damage') ? 'adv-hit' : ''}`}>
        {impactView('enemy')}
        <div className="adv-enemy-stage"><EnemyPortrait id={enemy.id} /></div>
        <h2>{enemy.name}</h2>
        <Bar value={battle.enemy.hp} max={battle.enemy.maxHp} kind="enemy" />
        <div className="adv-row">{battle.enemy.block > 0 && <span className="adv-chip adv-chip--block">🛡 {t("Block")} {battle.enemy.block}</span>}<Statuses who={battle.enemy} /></div>
        {!over && (
          <div className={`adv-intent adv-intent--${intent.kind}`}>
            <strong>{t('Next:')}</strong> {t(intent.label)}{attackTotal > 0 ? ` (${attackTotal} damage)`.replace('damage', t('damage')) : ''}
          </div>
        )}
      </section>

      <details className="fantasy-panel adv-log" aria-live="polite"><summary style={{cursor:"pointer",fontWeight:700}}>{t("Battle log")}</summary>
        {log.map((line, index) => <div key={`${index}-${line}`}>{t(line)}</div>)}
        {notice && <div className="adv-notice">{t(notice)}</div>}
      </details>

      <section className={`fantasy-panel adv-player ${impacts.some(hit => hit.side === 'player' && hit.kind === 'damage') ? 'adv-hit' : ''}`}>
        {impactView('player')}
        <div className="adv-row adv-row--space">
          <strong>{t('You')} · {t('Turn')} {battle.turn}</strong>
          <span className="adv-energy" title={t('Energy')}>{Array.from({ length: Math.max(3, battle.energy.energy) }, (_, i) => (
            <i key={i} className={i < battle.energy.energy ? 'adv-energy__dot adv-energy__dot--full' : 'adv-energy__dot'} />
          ))} <b>{battle.energy.energy}</b></span>
        </div>
        <Bar value={battle.player.hp} max={battle.player.maxHp} kind="player" />
        <div className="adv-row">{battle.player.block > 0 && <span className="adv-chip adv-chip--block">🛡 {t("Block")} {battle.player.block}</span>}<Statuses who={battle.player} /></div>
        <div className="adv-piles">{t('Draw')} {battle.drawPile.length} · {t('Discard')} {battle.discardPile.length}</div>
        {battle.playerActionSkipped && !over && <div className="adv-notice">{t('You are Stunned and cannot play cards this turn.')}</div>}
      </section>

      <section className="adv-hand" aria-label={t("Your hand")}>
        {battle.hand.map((id, index) => {
          const card = cardDefinitionsV1.find((item) => item.id === id);
          if (!card) return null;
          const verdict = canPlay(session, id);
          return (
            <button key={`${id}-${index}`} type="button" disabled={locked || !verdict.ok} onClick={() => playCardWithAnimation(card)} title={verdict.ok ? undefined : verdict.reason}
              className={`adv-card adv-card--${card.element}${verdict.ok ? '' : ' adv-card--dim'}`}>
              <span className="adv-card__cost">{card.energyCost}</span>
              <span className="adv-card__art"><CardArtwork cardId={card.id} cardName={card.name} /></span>
              <span className="adv-card__name">{card.name}</span>
              <span className="adv-card__type">{t(card.cardType.charAt(0).toUpperCase()+card.cardType.slice(1))}</span>
              <span className="adv-card__text">{t(card.effectText)}</span>
            </button>
          );
        })}
      </section>

      {!over && <div className="adv-actions"><button type="button" className="fantasy-btn fantasy-btn--primary" disabled={castingCard !== null} onClick={onEndTurn}>{t("End Turn")}</button></div>}

      {castingCard && createPortal(
        <div className={`adv-cast-overlay adv-cast-overlay--${castingCard.element}`} style={{position:"fixed",inset:0,display:"grid",placeItems:"center",zIndex:10000}} role="status" aria-label={castingCard.name}>
          <div className="adv-cast-overlay__flare" />
          <div className="adv-summon-field" aria-hidden="true">
            <div className="adv-summon-ring adv-summon-ring--outer" />
            <div className="adv-summon-ring adv-summon-ring--inner" />
            <div className="adv-summon-beam" />
          </div>
          <div className="adv-summon-motes" aria-hidden="true">
            {Array.from({ length: 0 }, (_, i) => {
              const angle = i * 2.39996;
              const radius = 90 + (i * 47 % 160);
              return <i key={i} style={{ '--dx': `${Math.cos(angle) * radius}px`, '--dy': `${Math.sin(angle) * radius}px`, '--delay': `${i % 8 * 35}ms`, '--size': `${5 + i % 6 * 2}px` } as CSSProperties} />;
            })}
          </div>
          <div className="adv-summon-stage">
          <div className="adv-cast-card" data-rarity={castingCard.rarity} style={{position:"relative",zIndex:6,opacity:1,visibility:"visible",animation:"none",display:"flex"}}>
            <div className="adv-cast-card__top">
              <span className="adv-cast-card__sigil" aria-hidden="true">✦</span>
              <span className="adv-cast-card__cost">{castingCard.energyCost} ✧</span>
            </div>
            <div className="adv-cast-card__art">
              <CardArtwork cardId={castingCard.id} cardName={castingCard.name} />
            </div>
            <h2 className="adv-cast-card__name">{castingCard.name}</h2>
            <span className="adv-cast-card__type">{t(castingCard.cardType.charAt(0).toUpperCase()+castingCard.cardType.slice(1))}</span>
            <p className="adv-cast-card__effect">{t(castingCard.effectText)}</p>
          </div>
          <SummonElement element={castingCard.element} />
          </div>
          <div className="adv-cast-overlay__shockwave" />
        </div>, document.body
      )}

      {over && (
        <div className="adv-overlay" role="dialog" aria-modal="true">
          <div className="fantasy-panel fantasy-panel--gold adv-overlay__box">
            <h2>{battle.result === 'victory' ? t('Victory!') : t('Defeated')}</h2>
            <p>{battle.result === 'victory' ? `${enemy.name} ${t('falls. You have')} ${battle.player.hp} HP ${t('left.')}` : t('Your journey ends here.')}</p>
            {battle.result === "victory" && <p style={{color:"#ffd56b",fontWeight:800}}>🪙 +{session.run.map.nodes[session.run.pending as string].type === "boss" ? 500 : session.run.map.nodes[session.run.pending as string].type === "elite" ? 200 : 75} Ember Coins</p>}
            <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={onLeave}>{t("Continue")}</button>
          </div>
        </div>
      )}
    </div>
  );
}
