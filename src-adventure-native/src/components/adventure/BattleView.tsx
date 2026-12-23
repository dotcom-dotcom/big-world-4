import { AdventureCardEffects } from '../cards/AdventureCardEffects.tsx';
import { fireCardCutout, FireScorchedEdge } from '../cards/FireScorchedEdge.tsx';
import { EnemyPortrait } from './EnemyPortrait.tsx';
import './battle-scene.css';
import { useI18n } from '../../i18n.tsx';
import { useEffect, useLayoutEffect, useRef, useState, type ReactElement, type CSSProperties } from 'react';
import { cardDefinitionsV1 } from '../../data/cardCatalogue.ts';
import { CardArtwork } from '../cards/CardArtwork.tsx';
import { getCurrentEnemyIntent } from '../../engine/combat/battleEngine.ts';
import type { CardDefinitionV1, EnemyDefinitionV1 } from '../../types/cardEffects.ts';
import type { BattleState, CombatantState } from '../../types/combat.ts';
import type { Session } from '../../adventure/session.ts';
import { canPlay } from '../../adventure/session.ts';
import { COMBO_RECIPES } from '../../engine/combat/comboCatalogue.ts';

interface BattleViewProps {
  session: Extract<Session, { kind: 'battle' }>;
  battle: BattleState;
  enemy: EnemyDefinitionV1;
  log: readonly string[];
  notice: string;
  onPlay: (cardId: string) => void;
  onEndTurn: () => void;
  onTactic: (choice: 'guard' | 'recover') => void;
  onLeave: () => void;
}

const STATUS_LABEL: Record<string, string> = {
  burn: '🔥 Burn', poison: '☠️ Poison', freeze: '❄️ Freeze', stun: '💫 Stun', weak: '🥀 Weak', vulnerable: '🎯 Vulnerable',
  thorns: '🌵 Thorns', shield: '🛡️ Shield', regeneration: '💚 Regen', strength: '💪 Strength', silence: '🤫 Silence',
};

// Layered elemental scenery, centered on the summoned card.
export function SummonElement({ element }: { element: string }): ReactElement {
  const leaves = [[90,120,-35],[490,100,40],[65,290,30],[510,310,-40],[130,460,65],[460,480,-60],[210,65,15],[390,540,25]];
  const stones = [[105,150,42],[480,130,52],[70,320,35],[510,340,43],[145,475,48],[450,485,32]];
  const drops = [[100,130],[480,100],[70,260],[520,260],[130,440],[460,460],[200,70],[400,520],[75,390],[525,390]];
  return <svg className={`adv-element-scene adv-element-scene--${element}`} viewBox="0 0 600 600" aria-hidden="true">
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

export function BattleView({ session, battle, enemy, log, notice, onPlay, onEndTurn, onTactic, onLeave }: BattleViewProps): ReactElement {
  const { t } = useI18n();
  const [deckOpen, setDeckOpen] = useState(false);
  useEffect(() => {
    if (!deckOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setDeckOpen(false); }
    };
    window.addEventListener('keydown', close, true);
    return () => window.removeEventListener('keydown', close, true);
  }, [deckOpen]);
  const [deckTab, setDeckTab] = useState<'all' | 'draw' | 'discard'>('all');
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
  const [impacts, setImpacts] = useState<{ side: 'enemy' | 'player'; amount: number; kind: 'damage' | 'heal' | 'block'; key: number; element?: string }[]>([]);
  const impactId = useRef(0);
  const enemyPanel = useRef<HTMLElement>(null);
  const playerPanel = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const before = previous.current;
    const after = { enemy: battle.enemy.hp, player: battle.player.hp, enemyBlock: battle.enemy.block, playerBlock: battle.player.block };
    const next: typeof impacts = [];
    for (const side of ['enemy', 'player'] as const) {
      const delta = after[side] - before[side];
      const block = after[side === 'enemy' ? 'enemyBlock' : 'playerBlock'] - before[side === 'enemy' ? 'enemyBlock' : 'playerBlock'];
      if (delta < 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const panel = (side === 'enemy' ? enemyPanel : playerPanel).current;
        if (panel) {
          panel.getAnimations().filter(a => a.id === 'hp-hit').forEach(a => a.cancel());
          const shake = panel.animate([
            { transform: 'translateX(0)', filter: 'brightness(1.35)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(-3px)' },
            { transform: 'translateX(0)', filter: 'brightness(1)' }
          ], { duration: 320, easing: 'ease-out' });
          shake.id = 'hp-hit';
        }
      }
      if (delta) next.push({ side, amount: Math.abs(delta), kind: delta < 0 ? 'damage' : 'heal', element: side === 'enemy' ? castingCard?.element : undefined, key: ++impactId.current });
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
  const [showResult, setShowResult] = useState(false);
  useEffect(() => {
    if (!battle.result) { setShowResult(false); return; }
    const timer = window.setTimeout(() => setShowResult(true), 550);
    return () => window.clearTimeout(timer);
  }, [battle.result]);
  const activeCombo = battle.lastCombo?.turn === battle.turn ? COMBO_RECIPES.find(combo => combo.id === battle.lastCombo?.id) : undefined;
  const locked = over || battle.playerActionSkipped || castingCard !== null;

  const playCardWithAnimation = (card: CardDefinitionV1): void => {
    if (castingCard !== null) return;
    setCastingCard(card);
    // Resolve after the cinematic, so a lethal hit cannot unmount the effect.
    playTimer.current = window.setTimeout(() => { playTimer.current = null; onPlay(card.id); }, 1950);
  };

  return (
    <div className="adv-battle adv-battle--cinematic">
      <section ref={enemyPanel} className="fantasy-panel adv-enemy">
        {impactView('enemy')}
        {impacts.filter(hit => hit.side === 'enemy' && hit.kind === 'damage').map(hit => <div key={hit.key} className={`adv-hit-fx adv-hit-fx--${hit.element ?? 'physical'}`} aria-hidden="true"><i/><i/><i/><b/></div>)}
        <div className="adv-enemy-stage">
          <div className="adv-enemy-card">
            <EnemyPortrait id={enemy.id} />
            <span className="adv-enemy-card__label">{enemy.name}</span>
          </div>
        </div>
        <h2>{enemy.name}</h2>
        <Bar value={battle.enemy.hp} max={battle.enemy.maxHp} kind="enemy" />
        <div className="adv-row">{battle.enemy.block > 0 && <span className="adv-chip adv-chip--block">🛡 {t("Block")} {battle.enemy.block}</span>}<Statuses who={battle.enemy} /></div>
        {activeCombo && battle.lastCombo && <div className="adv-combo-live" role="status" aria-live="polite">
          <span aria-hidden="true">⚡</span><div><strong>{t(activeCombo.name)}</strong><small>{t('Combo activated')} · +{battle.lastCombo.bonusDamage} {t('bonus damage')}</small></div>
        </div>}
        {battle.lastMinigame && <div className="adv-minigame-result" role="status" aria-live="polite" style={{margin:'10px auto',padding:'9px 14px',maxWidth:420,borderRadius:12,border:'1px solid #f0cd77',background:'linear-gradient(135deg,#251d38ee,#143b49ee)',color:'#fff4d5',textAlign:'center',fontWeight:800,boxShadow:'0 4px 18px #0007'}}>
          {battle.lastMinigame.kind === 'dice'
            ? <>🎲 {t('Dice result')}: {battle.lastMinigame.rolls.join(' + ')} = {battle.lastMinigame.total} ({battle.lastMinigame.rolls.length}d{battle.lastMinigame.sides})</>
            : <>🪙 {t('Coin toss')}: {battle.lastMinigame.face === 'heads' ? t('Heads') : t('Tails')}</>}
        </div>}
        {!over && (
          <div className={`adv-intent adv-intent--${intent.kind}`}>
            <strong>{t('Next:')}</strong> {t(intent.label)}{attackTotal > 0 ? ` (${attackTotal} damage)`.replace('damage', t('damage')) : ''}
          </div>
        )}
      </section>
      <section className="adv-cast-zone" aria-label={t('Card action')} aria-live="polite">
        {castingCard ? (
          <div className={`adv-cast-preview adv-cast-preview--${castingCard.element}`}>
            <SummonElement element={castingCard.element} />
            <div className="adv-cast-preview__card" data-rarity={castingCard.rarity} style={castingCard.element === 'fire' ? { clipPath: fireCardCutout(castingCard.rarity), position: 'relative' } : undefined}>
              {castingCard.element === 'fire' && <FireScorchedEdge rarity={castingCard.rarity} />}
              <span style={{position:"relative", display:"block", overflow:"hidden"}}><AdventureCardEffects element={castingCard.element} rarity={castingCard.rarity} /><CardArtwork cardId={castingCard.id} cardName={castingCard.name} /></span>
              <strong>{castingCard.name}</strong>
            </div>
          </div>
        ) : <div className="adv-cast-placeholder"><span aria-hidden="true">✦</span><small>{t('Select a card')}</small></div>}
      </section>


      <section ref={playerPanel} className="fantasy-panel adv-player">
        {impactView('player')}
        <div className="adv-row adv-row--space">
          <strong>{t('You')} · {t('Turn')} {battle.turn}</strong>
          <span className="adv-energy" title={t('Energy')}>{Array.from({ length: Math.max(3, battle.energy.energy) }, (_, i) => (
            <i key={i} className={i < battle.energy.energy ? 'adv-energy__dot adv-energy__dot--full' : 'adv-energy__dot'} />
          ))} <b>{battle.energy.energy}</b></span>
        </div>
        <Bar value={battle.player.hp} max={battle.player.maxHp} kind="player" />
        <div className="adv-row">{battle.player.block > 0 && <span className="adv-chip adv-chip--block">🛡 {t("Block")} {battle.player.block}</span>}<Statuses who={battle.player} /></div>
        <div className="adv-tactics" aria-label={t('Adventure tactics')}>
          <strong>{t('Adventure tactics')} · {session.tacticUsed ? '0' : '1'}/1</strong>
          <small>{t('Choose one tactic per battle.')}</small>
          <div className="adv-row">
            <button type="button" className="fantasy-btn fantasy-btn--ghost" disabled={locked || session.tacticUsed} onClick={() => onTactic('guard')}>🛡 {t('Guard stance')} +5 {t('Block')}</button>
            <button type="button" className="fantasy-btn fantasy-btn--ghost" disabled={locked || session.tacticUsed || battle.player.hp >= battle.player.maxHp} onClick={() => onTactic('recover')}>✚ {t('Recover')} +3 HP</button>
          </div>
        </div>
        <div className="adv-energy-hint">{t('Gain 3 energy each turn. Unused energy carries over (max 6).')}</div>
        <div className="adv-piles">{t('Draw')} {battle.drawPile.length} · {t('Discard')} {battle.discardPile.length}</div>
        {battle.playerActionSkipped && !over && <div className="adv-notice">{t('You are Stunned and cannot play cards this turn.')}</div>}
      </section>

      <div className="adv-hand-row">
      <button type="button" className="adv-deck-button" onClick={() => { setDeckTab('all'); setDeckOpen(true); }} aria-label={t("Deck")}>
        <span className="adv-deck-stack" aria-hidden="true"><span>✦</span></span>
        <strong>{t("Deck")}</strong><small>{battle.drawPile.length} / {session.run.runDeck.length}</small>
      </button>
      <section className="adv-hand" aria-label={t("Your hand")}>
        {battle.hand.map((id, index) => {
          const card = cardDefinitionsV1.find((item) => item.id === id);
          if (!card) return null;
          const verdict = canPlay(session, id);
          return (
            <button key={`${id}-${index}`} type="button" disabled={locked || !verdict.ok} onClick={() => playCardWithAnimation(card)} title={verdict.ok ? undefined : verdict.reason}
              style={card.element === 'fire' ? { clipPath: fireCardCutout(card.rarity) } : undefined}
              data-rarity={card.rarity} className={`adv-card adv-card--${card.element}${verdict.ok ? '' : ' adv-card--dim'}`}>
              {card.element === 'fire' && <FireScorchedEdge rarity={card.rarity} />}
              <span className="adv-card__cost">{card.energyCost}</span>
              <span className="adv-card__art" style={{position:"relative", display:"block", overflow:"hidden"}}><AdventureCardEffects element={card.element} rarity={card.rarity} /><CardArtwork cardId={card.id} cardName={card.name} /></span>
              <span className="adv-card__name">{card.name}</span>
              <span className="adv-card__type">{t(card.cardType.charAt(0).toUpperCase()+card.cardType.slice(1))}</span>
              <span className="adv-card__text">{t(card.effectText)}</span>
            </button>
          );
        })}
      </section>

      </div>

      {deckOpen && <div className="adv-deck-overlay" onClick={() => setDeckOpen(false)}>
        <section className="fantasy-panel adv-deck-dialog" role="dialog" aria-modal="true" aria-label={t("Deck")} onClick={e => e.stopPropagation()}>
          <div className="adv-row adv-row--space"><h2>{t("Deck")}</h2><button type="button" className="fantasy-btn" onClick={() => setDeckOpen(false)} aria-label={t("Close")}>✕</button></div>
          <div className="adv-row">{([ ['all', 'All', session.run.runDeck], ['draw', 'Draw', battle.drawPile], ['discard', 'Discard', battle.discardPile] ] as const).map(([tab, label, cards]) => <button type="button" key={tab} className="fantasy-btn" aria-pressed={deckTab === tab} onClick={() => setDeckTab(tab)}>{t(label)} ({cards.length})</button>)}</div>
          <div className="adv-deck-grid">{(deckTab === 'all' ? session.run.runDeck : deckTab === 'draw' ? battle.drawPile : battle.discardPile).map((id, index) => {
            const card = cardDefinitionsV1.find(c => c.id === id);
            return card ? <div key={`${id}-${index}`} className={`adv-card adv-card--${card.element}`} data-rarity={card.rarity} style={card.element === 'fire' ? { clipPath: fireCardCutout(card.rarity) } : undefined}>{card.element === 'fire' && <FireScorchedEdge rarity={card.rarity} />}<span className="adv-card__cost">{card.energyCost}</span><span className="adv-card__art" style={{position:"relative",display:"block",overflow:"hidden"}}><AdventureCardEffects element={card.element} rarity={card.rarity} /><CardArtwork cardId={card.id} cardName={card.name} /></span><span className="adv-card__name">{card.name}</span><span className="adv-card__text">{t(card.effectText)}</span></div> : null;
          })}</div>
        </section>
      </div>}

      <details className="fantasy-panel adv-log" aria-live="polite"><summary style={{cursor:"pointer",fontWeight:700}}>{t("Battle log")}</summary>
        {log.map((line, index) => <div key={`${index}-${line}`}>{t(line)}</div>)}
        
      </details>

      {notice && <div className="adv-notice" role="alert">{t(notice)}</div>}
      {!over && <div className="adv-actions"><button type="button" className="fantasy-btn fantasy-btn--primary" disabled={castingCard !== null} onClick={onEndTurn}>{t("End Turn")}</button></div>}


      {over && showResult && (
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
