import { ComboBookModal } from '../components/adventure/ComboBookModal.tsx';
import { loadDiscoveredCombos } from '../engine/combat/comboBookStorage.ts';
import { COMBO_RECIPES } from '../engine/combat/comboCatalogue.ts';
import { useI18n } from '../i18n.tsx';
import { useState, type ReactElement } from 'react';
import type { GameSettings } from '../types/settings.ts';
import { MAIN_MENU_ITEMS } from '../data/menuConfig.ts';
import { DAILY_MISSIONS, claimDailyMission, loadDailyProgress, type DailyProgress } from '../engine/dailyMissions.ts';
import type { ScreenId } from '../types/navigation.ts';
import {
  CardsIcon,
  CompassIcon,
  DeckIcon,
  SettingsIcon,
} from '../components/icons/FantasyIcons.tsx';

interface MainMenuScreenProps {
  settings: GameSettings;
  onSettingsChange: (next: GameSettings) => void;
  totalUniqueCards: number;
  totalOwnedCopies: number;
  totalAvailableCards?: number;
  onEarnCoins: (amount: number) => void;
  onNavigate: (screen: ScreenId) => void;
}

function renderMenuIcon(id: string): ReactElement {
  switch (id) {
    case 'adventure':
      return <CompassIcon size={22} />;
    case 'collection':
      return <CardsIcon size={22} />;
    case 'deck-builder':
      return <DeckIcon size={22} />;
    case 'recruitment':
      return <CardsIcon size={22} />;
    case 'shop':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 9H20L18.5 21H5.5L4 9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8 9V6A4 4 0 0 1 16 6V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M9 13H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'arena':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 4l5 5m-6 2l3-3m7 12l5-5m-3-3l3 3M8 8l8 8m-2-11l5 5m-12 9l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'settings':
    default:
      return <SettingsIcon size={22} />;
  }
}

export function MainMenuScreen({
  totalUniqueCards,
  totalOwnedCopies,
  totalAvailableCards = 82,
  onEarnCoins,
  onNavigate,
}: MainMenuScreenProps): ReactElement {
  const { t } = useI18n();
  const [showComboBook, setShowComboBook] = useState(false);
  const [comboIds] = useState(() => loadDiscoveredCombos());
  const [dailyProgress, setDailyProgress] = useState<DailyProgress>(() => loadDailyProgress());
  const claimMission = (missionId: string): void => {
    const result = claimDailyMission(missionId);
    setDailyProgress(result.progress);
    if (result.reward > 0) onEarnCoins(result.reward);
  };
  const achievements = [
    { id: 'first-victory', title: 'First Victory', value: dailyProgress.lifetime.battlesWon, target: 1 },
    { id: 'card-adept', title: 'Card Adept', value: dailyProgress.lifetime.cardsPlayed, target: 100 },
    { id: 'pathfinder', title: 'Pathfinder', value: dailyProgress.lifetime.nodesExplored, target: 25 },
    { id: 'elite-hunter', title: 'Elite Hunter', value: dailyProgress.lifetime.eliteDefeats, target: 5 },
    { id: 'boss-breaker', title: 'Boss Breaker', value: dailyProgress.lifetime.bossDefeats, target: 3 },
    { id: 'card-collector', title: 'Card Collector', value: totalUniqueCards, target: 20 },
  ];
  const catalogueSize = Math.max(1, totalAvailableCards);
  const discovered = Math.min(totalUniqueCards, catalogueSize);
  const collectionPercent = Math.round((discovered / catalogueSize) * 100);

  return (
    <main className="menu-screen">
      <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => setShowComboBook(true)} aria-haspopup="dialog" style={{position:'relative',zIndex:2}}>
        📚 {t('Combo Book')} · {comboIds.length}/{COMBO_RECIPES.length}
      </button>
      {showComboBook && <ComboBookModal discoveredIds={comboIds} onClose={() => setShowComboBook(false)} />}
      <small style={{opacity:0.7}}>Build: routes-combo-v2</small>
      <section className="menu-hero">
        <span className="menu-eyebrow">{t('YOUR ADVENTURE STARTS HERE')}</span>
        <h1 className="menu-title">LEGENDS OF THE ETERNAL DECK</h1>
        <p className="menu-tagline">
          {t('Collect elemental cards, build a deck from cards you own, and uncover new paths through the realms.')}
        </p>

        <button type="button" className="menu-primary-cta" onClick={() => onNavigate('adventure')}>
          <span className="menu-primary-cta__symbol" aria-hidden="true">⚔</span>
          <span className="menu-primary-cta__copy">
            <strong>{t('Begin Adventure')}</strong>
            <small>{t('Explore, meet travellers and face new challenges.')}</small>
          </span>
          <span className="menu-primary-cta__arrow" aria-hidden="true">→</span>
        </button>

        <section className="menu-collection-progress" aria-label={t('Collection progress')}>
          <div className="menu-collection-progress__heading">
            <strong>{t('Collection progress')}</strong>
            <span>{discovered} / {catalogueSize} · {collectionPercent}%</span>
          </div>
          <div
            className="menu-collection-progress__track"
            role="progressbar"
            aria-label={t('Cards discovered')}
            aria-valuemin={0}
            aria-valuemax={catalogueSize}
            aria-valuenow={discovered}
          >
            <span style={{ width: `${collectionPercent}%` }} />
          </div>
          <p>{t('Find new cards through Adventure and Recruitment.')}</p>
        </section>

        <div className="menu-showcase">
          <div className="menu-stat-pill">
            <strong>{totalOwnedCopies}</strong>
            <span>{t('Total Copies Owned')}</span>
          </div>
          <div className="menu-stat-pill">
            <strong>{t('7 Elements')}</strong>
            <span>{t('5 Rarity Tiers')}</span>
          </div>
        </div>

        <div className="menu-quick-actions" aria-label={t('Quick actions')}>
          <button type="button" onClick={() => onNavigate('collection')}>
            <span aria-hidden="true">✧</span>{t('Explore Cards')} <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={() => onNavigate('deck-builder')}>
            <span aria-hidden="true">▤</span>{t('Forge a Deck')} <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <nav className="fantasy-panel fantasy-panel--gold menu-nav-panel" aria-label={t('Main Menu')}>
        {MAIN_MENU_ITEMS.map((item) => {
          const isFeatured = item.id === 'adventure';
          const isShop = item.id === 'shop';
          const badge = item.id === 'collection'
            ? `${catalogueSize} ${t('Cards')}`
            : item.badge;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.locked}
              className={`menu-nav-btn ${isFeatured ? 'menu-nav-btn--featured' : ''} ${isShop ? 'menu-nav-btn--shop' : ''}`}
              onClick={() => {
                if (!item.locked) onNavigate(item.id);
              }}
            >
              <div className="menu-nav-left">
                <span className="menu-nav-icon">{renderMenuIcon(item.id)}</span>
                <span>
                  <span className="menu-nav-title">{t(item.label)}</span>
                  <span className="menu-nav-sub">{t(item.subtitle)}</span>
                </span>
              </div>
              {badge && (
                <span className={`menu-badge ${item.locked ? 'menu-badge--locked' : ''}`}>
                  {t(badge)}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <section className="daily-goals-panel fantasy-panel" aria-label={t('Daily missions and achievements')}>
        <div className="daily-goals-heading">
          <div>
            <span className="daily-goals-eyebrow">{t('A LITTLE PROGRESS EVERY DAY')}</span>
            <h2>{t('Daily Missions')}</h2>
            <p>{t('Complete these goals to earn extra Ember Coins.')}</p>
          </div>
          <span className="daily-reset-note">☀ {t('Resets each day')}</span>
        </div>
        <div className="daily-mission-grid">
          {DAILY_MISSIONS.map((mission) => {
            const value = dailyProgress.daily[mission.metric];
            const complete = value >= mission.target;
            const claimed = dailyProgress.claimedMissionIds.includes(mission.id);
            const percent = Math.min(100, Math.round((value / mission.target) * 100));
            return (
              <article className={`daily-mission-card ${complete ? 'is-complete' : ''}`} key={mission.id}>
                <div className="daily-mission-card__top">
                  <strong>{t(mission.title)}</strong>
                  <span>{Math.min(value, mission.target)} / {mission.target}</span>
                </div>
                <p>{t(mission.description)}</p>
                <div className="daily-mission-track" role="progressbar" aria-label={t(mission.title)} aria-valuemin={0} aria-valuemax={mission.target} aria-valuenow={Math.min(value, mission.target)}>
                  <span style={{ width: percent + '%' }} />
                </div>
                <div className="daily-mission-card__bottom">
                  <span>🪙 {mission.reward}</span>
                  <button type="button" className="fantasy-btn fantasy-btn--primary" disabled={!complete || claimed}
                    onClick={() => claimMission(mission.id)}>
                    {claimed ? t('Claimed') : t('Claim Reward')}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="achievement-heading">
          <div><h3>{t('Achievement Hall')}</h3><p>{t('Long-term milestones earned through normal play.')}</p></div>
          <span>{achievements.filter(item => item.value >= item.target).length} / {achievements.length}</span>
        </div>
        <div className="achievement-grid">
          {achievements.map((item) => {
            const complete = item.value >= item.target;
            const value = Math.min(item.value, item.target);
            return (
              <article className={`achievement-card ${complete ? 'is-unlocked' : ''}`} key={item.id}>
                <span className="achievement-card__icon" aria-hidden="true">{complete ? '🏅' : '🔒'}</span>
                <div className="achievement-card__copy">
                  <strong>{t(item.title)}</strong>
                  <small>{value} / {item.target}</small>
                </div>
                {complete && <span className="achievement-card__check" aria-label={t('Unlocked')}>✓</span>}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
