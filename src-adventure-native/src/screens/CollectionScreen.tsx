import { useI18n } from '../i18n.tsx';
import { useMemo, useState, useId, type ReactElement } from 'react';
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
        .vault-element-preview__fx { position:absolute; inset:0; z-index:6; pointer-events:none; overflow:hidden; border-radius:14px; }
        .vault-element-preview__fx svg { width:100%; height:100%; display:block; }
        .vault-fx-bolt { animation:vault-strike 4.8s linear infinite; }
        .vault-fx-fire { animation:vault-burn 3.2s ease-in-out infinite alternate; transform-box:fill-box; transform-origin:bottom center; }
        .vault-fx-root { animation:vault-grow 5s ease-in-out infinite alternate; stroke-dasharray:600; }
        .vault-fx-wave { animation:vault-wave 3s ease-in-out infinite alternate; }
        .vault-fx-rock { animation:vault-rock 4s ease-in-out infinite alternate; }
        .vault-fx-light { animation:vault-burn 4s ease-in-out infinite alternate; }
        .vault-fx-dark { animation:vault-wave 5s ease-in-out infinite alternate; }
        @keyframes vault-strike { 0%,65%,73%,79%,100%{opacity:0} 66%,70%,74%,78%{opacity:1} 68%,76%{opacity:.35} }
        @keyframes vault-burn { from{opacity:.65;transform:scale(.92,.88)} to{opacity:1;transform:scale(1.04,1.08)} }
        @keyframes vault-grow { from{stroke-dashoffset:180;opacity:.65} to{stroke-dashoffset:0;opacity:1} }
        @keyframes vault-wave { from{opacity:.45;transform:translateY(4px)} to{opacity:.9;transform:translateY(-4px)} }
        @keyframes vault-rock { from{transform:translateY(2px)} to{transform:translateY(-3px)} }
        @media(prefers-reduced-motion:reduce) { .vault-element-preview__fx * { animation:none !important; } .vault-fx-bolt{opacity:.7} }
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

/** Elemental scenery overlays, drawn in card coordinates. */
function VaultCardFx({ element }: { element: ElementType }): ReactElement {
  const uid = useId().replace(/:/g, '');
  const fire = uid + 'fire', glow = uid + 'glow', bark = uid + 'bark';
  const bolt = 'M22 -12 L92 78 68 84 158 167 134 174 219 250 197 258 280 348 261 352 322 430';
  const roots = [
    'M-8 15 Q32 48 21 95 T38 171 Q55 204 35 244 T46 330 Q59 370 20 430',
    'M-5 70 Q48 80 49 119 T77 159 M37 174 Q68 184 74 210 M38 244 Q13 269 7 302',
    'M308 -5 Q264 35 280 79 T266 158 Q246 187 267 230 T257 319 Q245 368 290 425',
    'M282 81 Q247 99 237 128 M265 230 Q291 249 299 283 M260 317 Q230 334 222 365'
  ];
  return <svg viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={fire} x1="0" y1="1" x2="0" y2="0"><stop stopColor="#ffdb69"/><stop offset=".45" stopColor="#ff7824"/><stop offset="1" stopColor="#d52b13" stopOpacity=".15"/></linearGradient>
      <filter id={glow} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
      <linearGradient id={bark}><stop stopColor="#352519"/><stop offset=".5" stopColor="#997044"/><stop offset="1" stopColor="#493a24"/></linearGradient>
    </defs>
    {element === 'lightning' && <g className="vault-fx-bolt">
      <path d={bolt} fill="none" stroke="#7755ff" strokeWidth="19" filter={`url(#${glow})`}/>
      <path d={bolt} fill="none" stroke="#b6a4ff" strokeWidth="7" strokeLinejoin="round"/>
      <path d={bolt} fill="none" stroke="#fff" strokeWidth="2.8" strokeLinejoin="round"/>
      <path d="M92 78 L45 115 56 130 12 163 M158 167 L211 132 205 109 260 77 M219 250 L263 219 277 228 308 201 M197 258 L151 291 162 305 114 348" fill="none" stroke="#e4dcff" strokeWidth="2.5"/>
    </g>}
    {element === 'fire' && <>
      <path d="M0 420V292 Q12 311 9 337 Q30 320 24 286 Q52 312 38 350 Q64 339 62 315 Q88 352 70 377 Q91 368 97 346 Q112 379 123 385 Q143 364 139 339 Q168 361 157 392 Q181 382 186 357 Q205 379 202 397 Q229 383 226 354 Q249 366 251 338 Q267 350 266 317 Q292 331 300 286 V420Z" fill="#3b201b" opacity=".8"/>
      <g className="vault-fx-fire" fill={`url(#${fire})`}>
        <path d="M0 420V320 Q20 341 13 360 Q34 350 31 315 Q59 345 40 377 Q64 370 65 346 Q88 368 77 394 Q106 385 111 365 Q130 392 146 391 Q162 380 159 361 Q181 379 175 403 Q203 395 211 369 Q232 381 239 354 Q257 365 262 335 Q282 347 300 309 V420Z"/>
        <path d="M0 0 H48 Q30 18 36 40 Q16 33 19 62 Q5 55 0 77Z"/>
      </g>
    </>}
    {element === 'nature' && roots.map((d,i) => <g key={i} className="vault-fx-root" style={{animationDelay:`${i*-.6}s`}}>
      <path d={d} fill="none" stroke="#30271b" strokeWidth={i%2 ? 5 : 13} strokeLinecap="round"/>
      <path d={d} fill="none" stroke={`url(#${bark})`} strokeWidth={i%2 ? 3 : 9} strokeLinecap="round"/>
    </g>)}
    {element === 'water' && <g className="vault-fx-wave" fill="#48bce8" stroke="#b9f4ff" strokeWidth="2">
      <path d="M0 420V354 Q35 319 69 359 T140 365 Q177 329 208 352 T300 333 V420Z" opacity=".8"/>
      <path d="M0 391 Q38 360 76 389 T152 386 T229 380 T300 365 V420H0Z" opacity=".7"/>
    </g>}
    {element === 'earth' && <g className="vault-fx-rock" fill="#9a704c" stroke="#d3ad7c" strokeWidth="2">
      <path d="M0 420V348L28 329 53 352 42 381 78 400 88 420Z M300 420V315L275 337 264 369 235 390 225 420Z"/>
      <path d="M0 65L19 42 33 60 22 87 0 99Z M300 119L277 137 283 165 300 175Z"/>
    </g>}
    {element === 'light' && <g className="vault-fx-light" fill="#ffe9a0" opacity=".7">
      <path d="M0 0H80L300 240V300Z M160 0H205L300 110V160Z"/>
    </g>}
    {element === 'dark' && <g className="vault-fx-dark" fill="#40245d" opacity=".85">
      <path d="M0 420V280 Q43 307 26 340 Q60 319 64 368 Q91 350 106 390 Q145 366 168 397 Q199 357 218 382 Q250 335 271 353 Q281 311 300 299 V420Z"/>
    </g>}
  </svg>;
}
