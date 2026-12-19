import { useI18n } from '../i18n.tsx';
import { useState, type ReactElement } from 'react';
import { REST_HEAL } from '../adventure/config.ts';
import {
  chooseNode, endTurn, leaveBattle, leaveNode, newSession, playHandCard, reachableNodes, nodeRewardCards, resolveNodeChoice, type Session,
} from '../adventure/session.ts';
import { BattleView } from '../components/adventure/BattleView.tsx';
import { MapView } from '../components/adventure/MapView.tsx';
import { NODE_ICON, NODE_LABEL } from '../components/adventure/nodeInfo.ts';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';

interface AdventureScreenProps {
  ownedQuantities: Readonly<Record<string, number>>;
  onBack: () => void;
}

const freshSeed = (): number => Math.floor(Math.random() * 2147483647);

export function AdventureScreen({ ownedQuantities, onBack }: AdventureScreenProps): ReactElement {
  const { t } = useI18n();
  const [session, setSession] = useState<Session>(() => newSession(freshSeed(), ownedQuantities));
  const [notice, setNotice] = useState('');
  const run = session.run;

  const apply = (next: Session): void => { setNotice(''); setSession(next); };
  const newRun = (): void => apply(newSession(freshSeed(), ownedQuantities));

  return (
    <section className="adv-screen">
      <ScreenHeader title={t("Adventure Mode")} subtitle={t("Act I: Whispering Emberwood")} onBack={onBack} />

      <div className="fantasy-panel adv-run">
        <span>❤️ {run.hp} / {run.maxHp} HP</span>
        <span>🃏 {run.runDeck.length} {t('cards')}</span>
        <span>🧭 {t('Nodes cleared:')} {run.visited.length}</span>
        <button type="button" className="fantasy-btn" onClick={newRun}>{t("New Run")}</button>
      </div>

      {session.kind === 'map' && (
        <>
          <p className="adv-hint">{t("Choose a glowing node to continue. The boss waits at the top.")}</p>
          <MapView map={run.map} available={reachableNodes(session)} visited={run.visited} onChoose={(id) => apply(chooseNode(session, id))} />
          <div className="adv-legend">{(Object.keys(NODE_ICON) as Array<keyof typeof NODE_ICON>).map((type) => <span key={type}>{NODE_ICON[type]} {t(NODE_LABEL[type])}</span>)}</div>
        </>
      )}

      {session.kind === 'battle' && (
        <BattleView session={session} battle={session.battle} enemy={session.enemy} log={session.log} notice={notice}
          onPlay={(id) => { const out = playHandCard(session, id); setNotice(out.message ?? ''); setSession(out.session); }}
          onEndTurn={() => apply(endTurn(session))} onLeave={() => apply(leaveBattle(session))} />
      )}

      {session.kind === 'node' && (() => {
        const node = run.map.nodes[run.pending as string];
        return (
          <div className="fantasy-panel fantasy-panel--gold adv-node-panel">
            <h2>{NODE_ICON[node.type]} {t(NODE_LABEL[node.type])}</h2>
            {node.type === 'rest' ? <>
              <p>{t("You rest by a quiet campfire and recover")} {REST_HEAL} HP {t('(never above your maximum).')}</p>
              <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => apply(leaveNode(session))}>{t("Rest and continue")}</button>
            </> : <>
              <p>{node.type === 'shop' ? t('Trade 3 HP for a temporary card.') : node.type === 'treasure' ? t('Choose a card to add to this run.') : t('Choose a reward or recover 6 HP.')}</p>
              <div className="adv-reward-grid">
                {nodeRewardCards(session).map(card => <button key={card.id} type="button" className="fantasy-btn adv-reward-card"
                  disabled={node.type === 'shop' && run.hp <= 3}
                  onClick={() => apply(resolveNodeChoice(session, 'reward', card.id))}>
                  <strong>{card.name}</strong><span>{card.effectText}</span>
                </button>)}
              </div>
              {node.type === 'event' && <button type="button" className="fantasy-btn" onClick={() => apply(resolveNodeChoice(session, 'heal'))}>+6 HP</button>}
              <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={() => apply(resolveNodeChoice(session, 'leave'))}>{t('Continue')}</button>
            </>} 
          </div>
        );
      })()}

      {session.kind === 'over' && (
        <div className="fantasy-panel fantasy-panel--gold adv-node-panel">
          <h2>{run.status === 'victory' ? '👑 ' + t('Act I conquered!') : '💀 ' + t('Your run has ended')}</h2>
          <p>{run.status === 'victory' ? `${t('You defeated the boss with')} ${run.hp} HP ${t('left.')}` : `${t('You fell after clearing')} ${run.visited.length - 1} ${t('node(s).')}`}</p>
          <div className="adv-actions">
            <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={newRun}>{t("Start a new run")}</button>
            <button type="button" className="fantasy-btn" onClick={onBack}>{t("Main menu")}</button>
          </div>
        </div>
      )}
    </section>
  );
}
