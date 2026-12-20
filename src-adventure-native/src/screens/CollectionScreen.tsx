import { useI18n } from '../i18n.tsx';
import { useMemo, useState, type ReactElement, type CSSProperties } from 'react';
import { CardDetailModal } from '../components/cards/CardDetailModal.tsx';
import { CardView } from '../components/cards/CardView.tsx';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';
import { ElementIcon } from '../components/icons/FantasyIcons.tsx';
import {
  filterAndSortCollection,
  getCollectionSummary,
  RARITY_LABELS,
} from '../engine/cardRules.ts';
import type {
  CardType,
  CollectionFilter,
  ElementType,
  OwnedCard,
  RarityType,
} from '../types/card.ts';

interface CollectionScreenProps {
  items: readonly OwnedCard[];
  onBack: () => void;
}

const SHOWCASE_CARD_IDS = new Set([
  'fire-ember-slash',
  'nature-elder-bloom',
  'water-glacier-mirror',
  'lightning-storm-conduit',
  'dark-void-reaper',
]);

const ELEMENTS: readonly ElementType[] = [
  'fire',
  'water',
  'nature',
  'lightning',
  'earth',
  'light',
  'dark',
];

const RARITIES: readonly RarityType[] = [
  'common',
  'rare',
  'epic',
  'legendary',
  'mythic',
];

const INITIAL_FILTER: CollectionFilter = {
  search: '',
  element: 'all',
  rarity: 'all',
  cardType: 'all',
  sortBy: 'rarity',
};

export function CollectionScreen({ items, onBack }: CollectionScreenProps): ReactElement {
  const { t } = useI18n();
  const [filter, setFilter] = useState<CollectionFilter>(INITIAL_FILTER);
  const [showcaseOnly, setShowcaseOnly] = useState<boolean>(false);
  const [ownedOnly, setOwnedOnly] = useState<boolean>(true);
  const [selectedItem, setSelectedItem] = useState<OwnedCard | null>(null);

  const visibleItems = useMemo(() => {
    const filtered = filterAndSortCollection(ownedOnly ? items.filter(item => item.quantity > 0) : items, filter);
    return showcaseOnly
      ? filtered.filter(({ card }) => SHOWCASE_CARD_IDS.has(card.id))
      : filtered;
  }, [items, filter, showcaseOnly, ownedOnly]);

  const summary = useMemo(() => getCollectionSummary(items), [items]);

  return (
    <section className="eternal-vault">
      <style>{`
        .vault-element-preview { position:relative; isolation:isolate; }
        .vault-element-preview__fx { position:absolute; inset:0; z-index:6; pointer-events:none; overflow:visible; }
        .vault-element-preview__fx svg { display:block; width:100%; height:100%; overflow:visible; }
        .vault-element-preview__fx .vault-trail { fill:none; stroke:currentColor; stroke-width:1.8; stroke-dasharray:28 110; animation:vault-flow 5s linear infinite; filter:drop-shadow(0 0 3px currentColor); }
        .vault-element-preview__fx .vault-spark { fill:currentColor; animation:vault-glint 2s ease-in-out infinite alternate; animation-delay:calc(var(--n) * -170ms); transform-box:fill-box; transform-origin:center; filter:drop-shadow(0 0 3px currentColor); }
        @keyframes vault-flow { to { stroke-dashoffset:-276; } }
        @keyframes vault-glint { from { opacity:.25; transform:scale(.55); } to { opacity:1; transform:scale(1.15); } }
        @media(prefers-reduced-motion:reduce) { .vault-element-preview__fx * { animation:none !important; } }
      `}</style>
      <div className="vault-rune-backdrop" aria-hidden="true" />

      <ScreenHeader
        title={t("Eternal Vault")}
        subtitle={`${t("Gilded Relic & Mythic Ink")} • ${summary.uniqueOwned}/${summary.totalCatalog} ${t("relics catalogued")}`}
        onBack={onBack}
        rightSlot={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className={`fantasy-btn ${ownedOnly ? 'fantasy-btn--primary' : 'fantasy-btn--ghost'}`} onClick={() => { setOwnedOnly(true); setShowcaseOnly(false); }}>
              {t("Owned Cards")} ({summary.uniqueOwned})
            </button>
            <button
              type="button"
              className={`fantasy-btn ${showcaseOnly ? 'fantasy-btn--primary' : 'fantasy-btn--ghost'}`}
              onClick={() => { setShowcaseOnly(true); setOwnedOnly(false); }}
            >
              {t("5-Rarity Art Showcase")}
            </button>
            <button
              type="button"
              className={`fantasy-btn ${!showcaseOnly && !ownedOnly ? 'fantasy-btn--primary' : 'fantasy-btn--ghost'}`}
              onClick={() => { setShowcaseOnly(false); setOwnedOnly(false); }}
            >
              {t("All Cards")} ({items.length})
            </button>
          </div>
        }
      />

      <div className="fantasy-panel collection-toolbar vault-toolbar">
        <div className="collection-search-row">
          <input
            type="search"
            className="fantasy-input"
            placeholder={t("Search relic name, effect, or element...")}
            value={filter.search}
            onChange={(e) => setFilter((prev) => ({ ...prev, search: e.target.value }))}
            aria-label={t("Search cards")}
          />

          <select
            className="fantasy-select"
            value={filter.cardType}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                cardType: e.target.value as CardType | 'all',
              }))
            }
            aria-label={t("Filter by card type")}
          >
            <option value="all">{t("All Types")}</option>
            <option value="attack">{t("Attack")}</option>
            <option value="skill">{t("Skill")}</option>
            <option value="power">{t("Power")}</option>
            <option value="spell">{t("Spell")}</option>
          </select>

          <select
            className="fantasy-select"
            value={filter.sortBy}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                sortBy: e.target.value as CollectionFilter['sortBy'],
              }))
            }
            aria-label={t("Sort cards")}
          >
            <option value="rarity">{t("Sort: Rarity")}</option>
            <option value="cost">{t("Sort: Energy Cost")}</option>
            <option value="element">{t("Sort: Element")}</option>
            <option value="name">{t("Sort: Name")}</option>
          </select>
        </div>

        <div className="filter-row" role="group" aria-label={t("Filter by element")}>
          <button
            type="button"
            className={`filter-chip ${filter.element === 'all' ? 'filter-chip--active' : ''}`}
            onClick={() => setFilter((prev) => ({ ...prev, element: 'all' }))}
          >
            {t('All Elements')}
          </button>
          {ELEMENTS.map((el) => (
            <button
              key={el}
              type="button"
              className={`filter-chip ${filter.element === el ? 'filter-chip--active' : ''}`}
              onClick={() => setFilter((prev) => ({ ...prev, element: el }))}
            >
              <ElementIcon element={el} size={14} />
              {t(el.charAt(0).toUpperCase() + el.slice(1))}
            </button>
          ))}
        </div>

        <div className="filter-row" role="group" aria-label={t("Filter by rarity")}>
          <button
            type="button"
            className={`filter-chip ${filter.rarity === 'all' ? 'filter-chip--active' : ''}`}
            onClick={() => setFilter((prev) => ({ ...prev, rarity: 'all' }))}
          >
            {t('All Rarities')}
          </button>
          {RARITIES.map((rarity) => (
            <button
              key={rarity}
              type="button"
              className={`filter-chip ${filter.rarity === rarity ? 'filter-chip--active' : ''}`}
              onClick={() => setFilter((prev) => ({ ...prev, rarity: rarity }))}
            >
              {t(RARITY_LABELS[rarity])}
            </button>
          ))}
        </div>
      </div>

      {visibleItems.length === 0 ? (
        <div className="fantasy-panel placeholder-panel">
          <h2 style={{ margin: 0 }}>{t("No matching relics")}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            {t('Try clearing your search query or switching to All Cards.')}
          </p>
        </div>
      ) : (
        <div className="collection-grid vault-grid">
          {visibleItems.map((item) => (
            <div key={item.card.id} className="vault-element-preview">
              <div className="vault-element-preview__fx" aria-hidden="true"><VaultCardFx element={item.card.element} /></div>
              <CardView item={item} onInspect={setSelectedItem} />
            </div>
          ))}
        </div>
      )}

      <CardDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}

/** Collection effects follow the full portrait card, not the battle-stage square. */
function VaultCardFx({ element }: { element: ElementType }): ReactElement {
  const colors: Record<ElementType, string> = { fire:'#ff9b45', water:'#66ddff', nature:'#91ef75', lightning:'#bcaaff', earth:'#e7b477', light:'#ffe68a', dark:'#cf8dff' };
  const outline = 'M150 3 H270 Q297 3 297 30 V390 Q297 417 270 417 H30 Q3 417 3 390 V30 Q3 3 30 3 Z';
  return <svg viewBox="0 0 300 420" preserveAspectRatio="none" style={{ color:colors[element] }} aria-hidden="true">
    <path className="vault-trail" d={outline}/>
    <path className="vault-trail" d={outline} style={{ animationDelay:'-2.5s', opacity:.65 }}/>
    {Array.from({length:20}, (_, n) => {
      const side = Math.floor(n / 5), t = (n % 5 + .5) / 5;
      const x = side === 0 ? 12 : side === 1 ? 12 + 276*t : side === 2 ? 288 : 288 - 276*t;
      const y = side === 0 ? 408 - 396*t : side === 1 ? 12 : side === 2 ? 12 + 396*t : 408;
      const shape = element === 'lightning' ? 'M0 -9 L4 -2 0 -1 3 2 -4 9 -1 2 -5 1Z' :
        element === 'fire' ? 'M0 -9 Q8 -1 3 6 Q0 10 -4 5 Q-8 0 0 -9Z' :
        element === 'nature' ? 'M-6 5 Q-8 -5 6 -7 Q8 5 -6 5Z' :
        element === 'water' ? 'M0 -8 Q10 3 4 7 Q0 11 -4 7 Q-10 3 0 -8Z' :
        element === 'earth' ? 'M-6 -3 L1 -8 7 -2 5 6 -4 7Z' :
        element === 'dark' ? 'M-6 -6 Q-1 2 6 -6 Q8 6 0 8 Q-8 5 -6 -6Z' :
        'M0 -9 L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z';
      return <g key={n} transform={`translate(${x} ${y})`}><path className="vault-spark" style={{'--n':n} as CSSProperties} d={shape}/></g>;
    })}
  </svg>;
}
