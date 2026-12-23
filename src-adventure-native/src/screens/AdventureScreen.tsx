import { fireCardCutout, FireScorchedEdge } from '../components/cards/FireScorchedEdge.tsx';
import { CardArtwork } from '../components/cards/CardArtwork.tsx';
import { AdventureCardEffects } from '../components/cards/AdventureCardEffects.tsx';
import { loadDeckStore } from '../engine/deckStorage.ts';
import { cardDefinitionsV1 } from '../data/cardCatalogue.ts';
import { STARTER_DECK_IDS } from '../data/starterDeck.ts';
import { validateBattleDeck } from '../engine/combat/validateCombatData.ts';
import { useI18n } from '../i18n.tsx';
import { useState, useEffect, useRef, type ReactElement } from 'react';
import { ADVENTURE_ACTS, REST_HEAL } from '../adventure/config.ts';
import {
  acceptCourierQuest, hasReachableParcel, courierQuestReady, claimCourierQuest, acceptRangerQuest, claimRangerQuest, rangerQuestProgress, bountyProgress, claimBounty, adventureEventStory, discoveryOptions, resolveDiscovery, useAdventureTactic, nextAct, chooseNode, endTurn, leaveBattle, leaveNode, newSession, playHandCard, reachableNodes, nodeRewardCards, resolveNodeChoice, type Session,
} from '../adventure/session.ts';
import { BattleView } from '../components/adventure/BattleView.tsx';
import { AdventureDeckModal } from '../components/adventure/AdventureDeckModal.tsx';
import { MapView } from '../components/adventure/MapView.tsx';
import { NODE_ICON, NODE_LABEL } from '../components/adventure/nodeInfo.ts';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';
import { recordDailyActivity } from '../engine/dailyMissions.ts';
import { loadDiscoveredCombos, recordDiscoveredCombo } from '../engine/combat/comboBookStorage.ts';
import { ComboBookModal } from '../components/adventure/ComboBookModal.tsx';

interface AdventureScreenProps {
  ownedQuantities: Readonly<Record<string, number>>;
  onBack: () => void;
  onEarnCoins: (amount: number) => void;
}

const freshSeed = (): number => Math.floor(Math.random() * 2147483647);

function prepareRun(owned: Readonly<Record<string, number>>): Session | null {
  const store = loadDeckStore();
  const selected = store.decks.find(deck => deck.id === store.activeDeckId);
  const usable = (deck: readonly string[]): boolean => {
    if (!validateBattleDeck(deck, cardDefinitionsV1).valid) return false;
    const counts: Record<string, number> = {};
    for (const id of deck) {
      counts[id] = (counts[id] ?? 0) + 1;
      if (counts[id] > (owned[id] ?? 0)) return false;
    }
    return true;
  };
  // Use only owned cards; recruitment no longer grants an extra starter deck.
  const fallback = [...STARTER_DECK_IDS, ...cardDefinitionsV1.map(card => card.id)]
    .filter((id, index, ids) => ids.indexOf(id) === index)
    .filter(id => (owned[id] ?? 0) > 0)
    .slice(0, 12);
  const deck = selected && usable(selected.cardIds) ? selected.cardIds : fallback;
  if (!usable(deck)) return null;
  return newSession(freshSeed(), owned, deck);
}

const RUN_KEY = 'eternal_deck_adventure_session_v1';
function restoreSession(owned: Readonly<Record<string, number>>): Session | null {
  try {
    const raw = localStorage.getItem(RUN_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Session;
    if (!saved || !['map', 'node', 'battle', 'over'].includes(saved.kind) ||
        !saved.run || !saved.run.map?.nodes || !Array.isArray(saved.run.runDeck) ||
        !Array.isArray(saved.run.visited) || !Number.isFinite(saved.run.hp)) return null;
    // A run owns a snapshot of its deck, including temporary reward cards.
    // Changing the selected deck outside Adventure must not invalidate it.
    if (!validateBattleDeck(saved.run.runDeck, cardDefinitionsV1).valid) return null;
    if (saved.kind === 'battle' && (!saved.battle || !saved.enemy ||
        saved.run.pending === null || !saved.run.map.nodes[saved.run.pending] ||
        saved.battle.enemyId !== saved.enemy.id)) return null;
    if (saved.kind === 'node' && (saved.run.pending === null || !saved.run.map.nodes[saved.run.pending])) return null;
    return saved;
  } catch { return null; }
}

export function AdventureScreen({ ownedQuantities, onBack, onEarnCoins }: AdventureScreenProps): ReactElement {
  const { t } = useI18n();
  const [session, setSession] = useState<Session | null>(() => restoreSession(ownedQuantities) ?? prepareRun(ownedQuantities));
  useEffect(() => {
    try {
      if (session) localStorage.setItem(RUN_KEY, JSON.stringify(session));
      else localStorage.removeItem(RUN_KEY);
    } catch { /* Storage unavailable; current run remains playable. */ }
  }, [session]);
  const lastVisited = useRef<{ act: string; ids: string[] } | null>(
    session ? { act: session.run.actId, ids: [...session.run.visited] } : null
  );
  useEffect(() => {
    if (!session) { lastVisited.current = null; return; }
    const { actId, visited } = session.run;
    const previous = lastVisited.current;
    if (previous && previous.act === actId) {
      const added = visited.filter(id => !previous.ids.includes(id)).length;
      if (added) recordDailyActivity('nodesExplored', added);
    }
    lastVisited.current = { act: actId, ids: [...visited] };
  }, [session]);
  const [notice, setNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  useEffect(() => {
    if (!confirmReset) return;
    const cancel = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); setConfirmReset(false); }
    };
    window.addEventListener('keydown', cancel, true);
    return () => window.removeEventListener('keydown', cancel, true);
  }, [confirmReset]);
  const [showRunDeck, setShowRunDeck] = useState(false);
  const [showComboBook, setShowComboBook] = useState(false);
  const [discoveredCombos, setDiscoveredCombos] = useState<string[]>(() => loadDiscoveredCombos());

  const apply = (next: Session): void => { setNotice(''); setSession(next); };
  const newRun = (): void => { setNotice(''); setConfirmReset(false); setSession(prepareRun(ownedQuantities)); };
  const rewardedBattles = useRef(new WeakSet<Extract<Session, { kind: 'battle' }>['battle']>());
  if (!session) return <section className="adv-screen"><ScreenHeader title={t("Adventure Mode")} subtitle={t("Choose your deck")} onBack={onBack} /><div className="fantasy-panel adv-node-panel"><p>{t("Choose a valid deck using only cards you own before starting an adventure.")}</p><button type="button" className="fantasy-btn" onClick={onBack}>{t("Main menu")}</button></div></section>;
  const run = session.run;
  const finishBattle = (finished: Extract<Session, { kind: 'battle' }>): void => {
    if (rewardedBattles.current.has(finished.battle) || !finished.battle.result) return;
    const next = leaveBattle(finished);
    rewardedBattles.current.add(finished.battle);
    if (finished.battle.result === 'victory') {
      const node = finished.run.pending ? finished.run.map.nodes[finished.run.pending] : undefined;
      onEarnCoins(node?.type === 'boss' ? 500 : node?.type === 'elite' ? 200 : 75);
      recordDailyActivity('battlesWon');
      if (node?.type === 'elite') recordDailyActivity('eliteDefeats');
      if (node?.type === 'boss') recordDailyActivity('bossDefeats');
    }
    apply(next);
  };

  return (
    <section className="adv-screen">
      <ScreenHeader title={t("Adventure Mode")} subtitle={t(ADVENTURE_ACTS.find(a => a.id === run.actId)?.name ?? "Whispering Emberwood")} onBack={onBack} />

      <div className="fantasy-panel adv-run">
        <span>❤️ {run.hp} / {run.maxHp} HP</span>
        <span>🃏 {run.runDeck.length} {t('cards')}</span>
        <button type="button" className="fantasy-btn fantasy-btn--ghost adv-run__deck-button" onClick={() => setShowRunDeck(true)} aria-haspopup="dialog">📖 {t('Review Run Deck')}</button>
        <span>🧭 {t('Nodes cleared:')} {run.visited.length}</span>
        <span>🏆 {t('Enemies defeated:')} {run.enemiesDefeated ?? 0}</span>
        <button type="button" className="fantasy-btn" onClick={() => setConfirmReset(true)}>{t("Reset adventure progress")}</button>
      </div>

      {showRunDeck && <AdventureDeckModal cardIds={run.runDeck} onClose={() => setShowRunDeck(false)} />}
      {showComboBook && <ComboBookModal discoveredIds={discoveredCombos} onClose={() => setShowComboBook(false)} />}
      {confirmReset && <div className="fantasy-panel adv-node-panel" role="alertdialog" aria-label={t("Reset adventure progress")}>
        <p>{t("Reset this adventure? Your collection, coins and saved decks will be kept.")}</p>
        <button type="button" className="fantasy-btn" onClick={newRun}>{t("Confirm reset")}</button>
        <button type="button" className="fantasy-btn" onClick={() => setConfirmReset(false)}>{t("Cancel")}</button>
      </div>}
      {session.kind === 'map' && (
        <>
          <div className="fantasy-panel adv-node-panel">
            <h2>📜 {t('Regional bounty')}</h2>
            <p>{t('Battles')}: {bountyProgress(run).fights}/3 · {t('Discoveries')}: {bountyProgress(run).discoveries}/2</p>
            {run.bountyClaimed ? <span>{t('Reward claimed')}</span> :
              <button type="button" className="fantasy-btn fantasy-btn--primary" disabled={!bountyProgress(run).ready}
                onClick={() => { const next = claimBounty(session); if (next !== session) { apply(next); onEarnCoins(150); } }}>{t('Claim bounty')} · 150 🪙</button>}
          </div>
          {run.npcQuest && <div className="fantasy-panel adv-node-panel">
            <h2>🏹 {t('Ranger contract')}</h2>
            <p>{t('Clear two new enemy camps')}: {Math.min(2, rangerQuestProgress(run).count)}/2</p>
            {run.npcQuest.status === 'claimed' ? <span>{t('Reward claimed')}</span> :
              <button type="button" className="fantasy-btn fantasy-btn--primary" disabled={!rangerQuestProgress(run).ready}
                onClick={() => { const next = claimRangerQuest(session); if (next !== session) { apply(next); onEarnCoins(250); } }}>
                {t('Claim bounty')} · 250 🪙
              </button>}
          </div>}
          {run.courierQuest && <div className="fantasy-panel adv-node-panel">
            <h2>📦 {t('Lost parcel')}</h2>
            <p>{t(run.courierQuest.status === 'claimed' ? 'Reward claimed' : courierQuestReady(run) ? 'Parcel found. Deliver it from your current location.' : 'Find a new treasure cache to recover the parcel.')}</p>
            {run.courierQuest.status === 'active' && <button type="button" className="fantasy-btn fantasy-btn--primary"
              disabled={!courierQuestReady(run)}
              onClick={() => { const next = claimCourierQuest(session); if (next !== session) { apply(next); onEarnCoins(300); } }}>
              {t('Deliver parcel')} · 300 🪙
            </button>}
          </div>}
          <p className="adv-hint">{t('Choose one of the connected paths ahead. Each place can be cleared only once.')}</p>
          {notice && <p className="adv-notice" role="alert">{notice}</p>}
          <MapView map={run.map} position={run.position} available={reachableNodes(session)} visited={run.visited} questTargets={[...(run.npcQuest?.status === 'active' ? Object.values(run.map.nodes)
            .filter(node => ['combat', 'elite'].includes(node.type) && !run.visited.includes(node.id)).map(node => node.id) : []), ...(run.courierQuest?.status === 'active' && !courierQuestReady(run) ? Object.values(run.map.nodes).filter(node => node.type === 'treasure' && !run.visited.includes(node.id)).map(node => node.id) : [])]} onChoose={(id) => {
              try {
                const next = chooseNode(session, id);
                apply(next);
              } catch (error) {
                setNotice(error instanceof Error ? error.message : 'Could not start encounter.');
              }
            }} />
          <div className="adv-legend">{(Object.keys(NODE_ICON) as Array<keyof typeof NODE_ICON>).map((type) => <span key={type}>{NODE_ICON[type]} {t(NODE_LABEL[type])}</span>)}</div>
        </>
      )}

      {session.kind === 'battle' && (
        <BattleView session={session} battle={session.battle} enemy={session.enemy} log={session.log} notice={notice}
          onPlay={(id) => {
            const out = playHandCard(session, id);
            if (out.session !== session) recordDailyActivity('cardsPlayed');
            if (out.session.kind === 'battle' && out.session.battle.lastCombo &&
                out.session.battle.lastCombo.id !== session.battle.lastCombo?.id) {
              setDiscoveredCombos(recordDiscoveredCombo(out.session.battle.lastCombo.id));
            }
            setNotice(out.message ?? '');
            setSession(out.session);
          }}
          onTactic={(choice) => apply(useAdventureTactic(session, choice))} onEndTurn={() => { try { apply(endTurn(session)); } catch (error) { setNotice(error instanceof Error ? error.message : 'Could not end turn.'); } }} onLeave={finishBattle.bind(null, session)} />
      )}

      {session.kind === 'node' && (() => {
        const node = run.map.nodes[run.pending as string];
        return (
          <div className="fantasy-panel fantasy-panel--gold adv-node-panel">
            <h2>{NODE_ICON[node.type]} {node.type === 'event' ? t(adventureEventStory(session).title) : t(NODE_LABEL[node.type])}</h2>
            {node.type === 'event' ? <>
              <p>{t(adventureEventStory(session).description)}</p>
              <div className="adv-actions">
                {!run.courierQuest && hasReachableParcel(leaveNode(session).run) && <button type="button" className="fantasy-btn" onClick={() => apply(acceptCourierQuest(session))}>
                  📦 {t('Accept lost parcel quest')}
                </button>}
                {!run.npcQuest && <button type="button" className="fantasy-btn" onClick={() => apply(acceptRangerQuest(session))}>
                  🏹 {t('Accept ranger contract')}
                </button>}
                {discoveryOptions(session).map(option => <button key={option.action} type="button" className="fantasy-btn fantasy-btn--primary" disabled={option.disabled} onClick={() => apply(resolveDiscovery(session, option.action))}>{t(option.label)}</button>)}
                <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={() => apply(resolveNodeChoice(session, 'leave'))}>{t('Continue')}</button>
              </div>
            </> : node.type === 'empty' ? <>
              <p>{t('A quiet stretch of road. Nothing happens here.')}</p>
              <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => apply(leaveNode(session))}>{t('Continue')}</button>
            </> : node.type === 'rest' ? <>
              <p>{t("You rest by a quiet campfire and recover")} {REST_HEAL} HP {t('(never above your maximum).')}</p>
              <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => apply(leaveNode(session))}>{t("Rest and continue")}</button>
            </> : <>
              <p>{node.type === 'shop' ? t('Trade 3 HP for a temporary card.') : node.type === 'treasure' ? t('Choose a card to add to this run.') : t('Pay 3 HP for a card, or recover 6 HP.')}</p>
              <div className="adv-reward-grid">
                {nodeRewardCards(session).map(card => <button key={card.id} type="button" className="fantasy-btn adv-reward-card"
                  disabled={node.type === 'shop' && run.hp <= 3}
                  onClick={() => apply(resolveNodeChoice(session, 'reward', card.id))}>
                  <span className="adv-card__art" style={{position:'relative', display:'block', overflow:'hidden', width:'100%', maxWidth:120, margin:'0 auto', ...(card.element === 'fire' ? { clipPath: fireCardCutout(card.rarity) } : {})}}>
                    {card.element === 'fire' && <FireScorchedEdge rarity={card.rarity} />}
                    <AdventureCardEffects element={card.element} rarity={card.rarity} />
                    <CardArtwork cardId={card.id} cardName={card.name} />
                  </span>
                  <strong>{card.name}</strong><span>{t(card.effectText)}</span>
                </button>)}
              </div>
              <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={() => apply(resolveNodeChoice(session, 'leave'))}>{t('Continue')}</button>
            </>} 
          </div>
        );
      })()}

      {session.kind === 'over' && (
        <div className="fantasy-panel fantasy-panel--gold adv-node-panel">
          <h2>{run.status === 'victory' ? '👑 ' + t('Act conquered!') : '💀 ' + t('Your run has ended')}</h2>
          <p>{run.status === 'victory' ? `${t('You defeated the boss with')} ${run.hp} HP ${t('left.')}` : `${t('You fell after clearing')} ${Math.max(0, run.visited.length - 1)} ${t('node(s).')}`}</p>
          <div className="adv-actions">
            {run.status === 'victory' && ADVENTURE_ACTS.findIndex(a => a.id === run.actId) < ADVENTURE_ACTS.length - 1 &&
              <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => apply(nextAct(session))}>{t("Continue to next act")}</button>}
            <button type="button" className="fantasy-btn" onClick={newRun}>{t("Start a new run")}</button>
            <button type="button" className="fantasy-btn" onClick={onBack}>{t("Main menu")}</button>
          </div>
        </div>
      )}
    </section>
  );
}
