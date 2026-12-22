import { ComboBookModal } from '../components/adventure/ComboBookModal.tsx';
import { loadDiscoveredCombos } from '../engine/combat/comboBookStorage.ts';
import { COMBO_RECIPES } from '../engine/combat/comboCatalogue.ts';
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
  'noel',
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
  const [showComboBook, setShowComboBook] = useState(false);
  const [comboIds] = useState(() => loadDiscoveredCombos());
  const [filter, setFilter] = useState<CollectionFilter>(INITIAL_FILTER);
  const [showcaseOnly, setShowcaseOnly] = useState<boolean>(false);
  const [ownedOnly, setOwnedOnly] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<OwnedCard | null>(null);

  const visibleItems = useMemo(() => {
    const filtered = filterAndSortCollection(items.filter(item => !ownedOnly || item.quantity > 0), filter);
    return showcaseOnly
      ? filtered.filter(({ card }) => SHOWCASE_CARD_IDS.has(card.id))
      : filtered;
  }, [items, filter, showcaseOnly, ownedOnly]);

  const summary = useMemo(() => getCollectionSummary(items), [items]);

  return (
    <section className="eternal-vault">
      <style>{`
        .vault-element-preview { position:relative; isolation:isolate; }
        .vault-locked .vault-element-preview__fx { display:none; }
        .vault-locked .card-frame { filter:grayscale(1) brightness(.48); }
        .vault-locked .card-frame:hover { filter:grayscale(.8) brightness(.65); }
        .eternal-vault .card-skill-text, .eternal-vault .card-name, .eternal-vault .card-skill-label { color:#fff8e7; opacity:1; text-shadow:0 1px 3px #000; }
        .eternal-vault .card-effect-box { background:#17202d; }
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
            <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => setShowComboBook(true)} aria-haspopup="dialog">📚 {t("Combo Book")} ({comboIds.length}/{COMBO_RECIPES.length})</button>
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

      {showComboBook && <ComboBookModal discoveredIds={comboIds} onClose={() => setShowComboBook(false)} />}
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
            {t('Try clearing your search query or clearing the filters.')}
          </p>
        </div>
      ) : (
        <div className="collection-grid vault-grid">
          {visibleItems.map((item) => (
            <div key={item.card.id} className={`vault-element-preview ${item.quantity === 0 ? "vault-locked" : ""}`}>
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
  const water = uid+'water', stone = uid+'stone', gold = uid+'gold', voidInk = uid+'void';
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
      <linearGradient id={water} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b9f8ff"/><stop offset=".35" stopColor="#32b9ed"/><stop offset="1" stopColor="#063b78"/></linearGradient>
      <linearGradient id={stone} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f0c48a"/><stop offset=".45" stopColor="#856044"/><stop offset="1" stopColor="#352b30"/></linearGradient>
      <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffbd4"/><stop offset=".5" stopColor="#ffd36b"/><stop offset="1" stopColor="#eaa237" stopOpacity="0"/></linearGradient>
      <linearGradient id={voidInk} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b28aff" stopOpacity=".2"/><stop offset=".45" stopColor="#6335a5"/><stop offset="1" stopColor="#190d30"/></linearGradient>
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
    {element === 'water' && <>
      <g className="vault-fx-wave">
        <path d="M0 420V327 Q22 337 35 307 Q46 282 67 300 Q48 300 48 321 Q63 310 77 326 Q96 350 119 340 Q145 324 169 345 Q195 364 215 337 Q236 313 257 327 Q279 340 300 305 V420Z" fill={`url(#${water})`} opacity=".92"/>
        <path d="M0 374 Q27 354 55 369 T110 365 T165 370 T220 360 T275 357 L300 345 V420H0Z" fill="#176baf" opacity=".8"/>
        <path d="M0 332 Q22 342 35 311 Q47 285 65 300 M49 321 Q65 312 78 329 Q98 350 120 340 Q145 326 168 345 M215 338 Q238 315 257 329 Q280 342 300 307" fill="none" stroke="#e0fbff" strokeWidth="3"/>
        <path d="M8 391 Q35 380 60 390 M97 382 Q120 371 143 382 M184 399 Q214 386 244 395 M258 373 Q280 364 298 367" fill="none" stroke="#92edff" strokeWidth="2" opacity=".8"/>
        {[ [19,292,4],[29,276,2],[80,306,3],[251,300,4],[274,286,2],[286,271,3] ].map(([x,y,r],i)=><circle key={i} cx={x} cy={y} r={r} fill="#c5f7ff" opacity=".8"/>)}
      </g>
    </>}
    {element === 'earth' && <g className="vault-fx-rock">
      {[
        'M0 420V345L20 325 48 341 55 371 83 388 94 420Z',
        'M300 420V310L276 326 260 353 267 376 238 391 228 420Z',
        'M0 49L18 36 36 57 26 83 0 97Z',
        'M300 109L281 124 273 150 288 168 300 172Z'
      ].map((d,i)=><path key={i} d={d} fill={`url(#${stone})`} stroke="#382c2b" strokeWidth="3" strokeLinejoin="round"/>)}
      <path d="M0 345L20 325 48 341 25 353 0 345 M25 353L32 380 55 371 M32 380L12 404 0 400 M55 371L63 397 83 388 M300 310L276 326 287 344 300 338 M287 344L278 369 267 376 M0 49L18 36 21 60 0 70 M300 109L281 124 292 143 300 140" fill="none" stroke="#e2b77d" strokeWidth="2"/>
      <path d="M0 402L25 384 32 391 46 374 M300 391L280 378 274 387 256 370" fill="none" stroke="#f3c26c" strokeWidth="2.5"/>
      <path d="M12 307l7 -10 8 7 -5 12z M276 296l8 -12 8 9 -7 10z" fill="#bc9060" stroke="#5e4638" strokeWidth="2"/>
    </g>}
    {element === 'light' && <g className="vault-fx-light">
      <path d="M0 0H62L300 231V284Z M100 0H132L300 146V180Z M205 0H220L300 65V83Z" fill={`url(#${gold})`} opacity=".7"/>
      <path d="M0 0H37L230 196Z M300 0H269L300 42Z" fill="#fff6c1" opacity=".55"/>
      <g fill="#fff3b0" stroke="#ffdc77" strokeWidth="1">
        {[ [24,69,7],[267,82,5],[42,324,5],[273,347,8],[105,42,4],[231,39,3] ].map(([x,y,r],i)=><path key={i} d={`M${x} ${y-r} Q${x+1} ${y-1} ${x+r} ${y} Q${x+1} ${y+1} ${x} ${y+r} Q${x-1} ${y+1} ${x-r} ${y} Q${x-1} ${y-1} ${x} ${y-r}Z`}/>)}
      </g>
    </g>}
    {element === 'dark' && <g className="vault-fx-dark">
      <path d="M0 420V270 Q25 290 21 323 Q45 307 46 340 Q65 327 74 358 Q89 374 107 370 Q130 364 142 392 Q169 380 183 390 Q202 359 224 374 Q248 344 261 355 Q279 334 280 312 Q290 326 300 287 V420Z" fill={`url(#${voidInk})`} opacity=".94"/>
      <path d="M0 302 Q31 326 18 350 Q47 335 56 365 Q64 386 94 382 M300 317 Q273 339 278 360 Q256 349 244 375 Q231 394 211 389" fill="none" stroke="#a778f4" strokeWidth="3" opacity=".85"/>
      <path d="M0 0H47 Q26 20 31 43 Q11 37 0 80Z M300 0H268 Q280 24 267 48 Q288 42 300 71Z" fill="#36204e" opacity=".85"/>
      {[ [20,255],[39,290],[263,278],[283,246],[82,344],[228,333] ].map(([x,y],i)=><path key={i} d={`M${x} ${y-6} l3 6 -3 6 -3 -6z`} fill="#c9a8ff" opacity=".8"/>)}
    </g>}
  </svg>;
}
