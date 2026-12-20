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

// Small original vector glyphs, shared by the spell particles.
const ELEMENT_GLYPHS: Record<string, ReactElement> = {
  nature: <><path d="M3 21C1 9 10 3 22 2c1 11-4 20-16 20Z" fill="currentColor"/><path d="M3 24 18 7M9 17l-1-6m5 2 6-1" fill="none" stroke="#174d29" strokeWidth="1.4" strokeLinecap="round"/></>,
  water: <><path d="M12 1C9 7 4 12 4 16a8 8 0 0 0 16 0c0-4-5-9-8-15Z" fill="currentColor"/><path d="M7 15c-1 4 2 6 5 6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></>,
  fire: <><path d="M12 1c3 8 10 10 9 16a9 9 0 0 1-18 0c0-4 3-7 5-9 0 4 2 5 3 5 2-4 2-8 1-12Z" fill="currentColor"/><path d="M12 12c1 4 5 5 4 8-1 4-8 4-8 0 0-3 3-5 4-8Z" fill="#fff2b0"/></>,
  lightning: <path d="M14 1 3 14h8l-2 9 13-15h-9Z" fill="currentColor" stroke="#fff" strokeWidth="1"/>,
  earth: <><path d="m3 8 8-6 10 5 2 11-10 5L2 17Z" fill="currentColor"/><path d="m3 8 10 5 8-6m-8 6v10" fill="none" stroke="#593d28" strokeWidth="1.5"/></>,
  light: <><path d="m12 0 3 8 9 4-9 3-3 9-3-9-9-3 9-4Z" fill="currentColor"/><circle cx="12" cy="12" r="3" fill="#fff"/></>,
  dark: <><path d="M17 2a10 10 0 1 0 5 16A10 10 0 0 1 17 2Z" fill="currentColor"/><path d="m19 1 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="currentColor"/></>,
};
function ElementGlyph({ element }: { element: string }): ReactElement {
  return <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">{ELEMENT_GLYPHS[element] ?? ELEMENT_GLYPHS.light}</svg>;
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
  return (
    <div className={`adv-bar adv-bar--${kind}`} role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <div className="adv-bar__fill" style={{ width: `${Math.max(0, (value / max) * 100)}%` }} />
      <span className="adv-bar__text">{value} / {max}</span>
    </div>
  );
}

export function BattleView({ session, battle, enemy, log, notice, onPlay, onEndTurn, onLeave }: BattleViewProps): ReactElement {
  const { t } = useI18n();
  const [castingCard, setCastingCard] = useState<CardDefinitionV1 | null>(null);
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
    onPlay(card.id);
  };

  return (
    <div className="adv-battle">
      <section className={`fantasy-panel adv-enemy ${impacts.some(hit => hit.side === 'enemy' && hit.kind === 'damage') ? 'adv-hit' : ''}`}>
        {impactView('enemy')}
        <h2>{enemy.name}</h2>
        <Bar value={battle.enemy.hp} max={battle.enemy.maxHp} kind="enemy" />
        <div className="adv-row">{battle.enemy.block > 0 && <span className="adv-chip adv-chip--block">🛡 {t("Block")} {battle.enemy.block}</span>}<Statuses who={battle.enemy} /></div>
        {!over && (
          <div className={`adv-intent adv-intent--${intent.kind}`}>
            <strong>{t('Next:')}</strong> {t(intent.label)}{attackTotal > 0 ? ` (${attackTotal} damage)`.replace('damage', t('damage')) : ''}
          </div>
        )}
      </section>

      <section className="fantasy-panel adv-log" aria-live="polite">
        {log.map((line, index) => <div key={`${index}-${line}`}>{t(line)}</div>)}
        {notice && <div className="adv-notice">{t(notice)}</div>}
      </section>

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
        <div className={`adv-cast-overlay adv-cast-overlay--${castingCard.element}`} role="status" aria-label={castingCard.name}>
          <div className="adv-cast-overlay__flare" />
          <div className="adv-summon-field" aria-hidden="true">
            <div className="adv-summon-ring adv-summon-ring--outer" />
            <div className="adv-summon-ring adv-summon-ring--inner" />
            <div className="adv-summon-beam" />
          </div>
          <div className="adv-cast-particles" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} style={{ '--particle': i } as CSSProperties}><ElementGlyph element={castingCard.element} /></i>
            ))}
          </div>
          <div className="adv-cast-card" data-rarity={castingCard.rarity}>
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
          <div className="adv-cast-overlay__shockwave" />
        </div>, document.body
      )}

      {over && (
        <div className="adv-overlay" role="dialog" aria-modal="true">
          <div className="fantasy-panel fantasy-panel--gold adv-overlay__box">
            <h2>{battle.result === 'victory' ? t('Victory!') : t('Defeated')}</h2>
            <p>{battle.result === 'victory' ? `${enemy.name} ${t('falls. You have')} ${battle.player.hp} HP ${t('left.')}` : t('Your journey ends here.')}</p>
            <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={onLeave}>{t("Continue")}</button>
          </div>
        </div>
      )}
    </div>
  );
}
