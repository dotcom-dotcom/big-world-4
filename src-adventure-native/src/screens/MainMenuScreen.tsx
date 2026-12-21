import { useI18n } from '../i18n.tsx';
import type { ReactElement } from 'react';
import type { GameSettings } from '../types/settings.ts';
import { MAIN_MENU_ITEMS } from '../data/menuConfig.ts';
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
  onNavigate,
}: MainMenuScreenProps): ReactElement {
  const { t } = useI18n();
  const catalogueSize = Math.max(1, totalAvailableCards);
  const discovered = Math.min(totalUniqueCards, catalogueSize);
  const collectionPercent = Math.round((discovered / catalogueSize) * 100);

  return (
    <main className="menu-screen">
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
    </main>
  );
}
