import { cardDefinitionsV1 } from '../data/cardCatalogue.ts';
import { ChristmasFrame } from '../components/cards/ChristmasFrame.tsx';
import { useI18n } from '../i18n.tsx';
import { useMemo, useState, type CSSProperties, type ReactElement } from 'react';
import { CardArtwork } from '../components/cards/CardArtwork.tsx';
import { RARITY_LABELS } from '../engine/cardRules.ts';
import { ScreenHeader } from '../components/common/ScreenHeader.tsx';
import {
  formatShopNumber, getRemainingStock, loadShopSave, openEquipmentChest, purchaseShopItem,
  saveShopSave, SHOP_ITEMS, summonCard, type ShopCategory, type ShopItem, type ShopSave, type PullResult,
} from '../engine/shopStorage.ts';

interface ShopScreenProps { starterOwned: Readonly<Record<string, number>>; onBack: () => void; onSaveChange: (save: ShopSave) => void; }
type MainTab = 'shop' | 'recruitment';
type Banner = 'standard' | 'premium' | 'limited';
type ShopFilter = 'all' | ShopCategory;

export function ShopScreen({ onBack, onSaveChange, starterOwned }: ShopScreenProps): ReactElement {
  const { t } = useI18n();
  const [save, setSave] = useState<ShopSave>(() => loadShopSave());
  const [mainTab, setMainTab] = useState<MainTab>('shop');
  const [banner, setBanner] = useState<Banner>('standard');
  const [filter, setFilter] = useState<ShopFilter>('all');
  const [notice, setNotice] = useState<{ message: string; success: boolean } | null>(null);
  const [pulling, setPulling] = useState(false);
  const [pullResults, setPullResults] = useState<PullResult[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [chestReward, setChestReward] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => SHOP_ITEMS.filter((item) => filter === 'all' || item.category === filter),
    [filter],
  );

  const commitSave = (next: ShopSave) => {
    setSave(next);
    saveShopSave(next);
    onSaveChange(next);
  };

  const handlePurchase = (item: ShopItem) => {
    const result = purchaseShopItem(save, item);
    if (result.error) {
      setNotice({ message: t(result.error), success: false });
      return;
    }
    commitSave(result.save);
    if (item.id === 'equipment-chest') {
      const chest = openEquipmentChest(result.save);
      commitSave(chest.save);
      setChestReward(chest.reward);
      setNotice({ message: t('The chest revealed: ') + t(chest.reward) + '!', success: true });
    } else {
      setNotice({ message: `${t('Purchased')} ${t(item.name)} — ${t(item.rewardLabel)}.`, success: true });
    }
  };

  const handleSummon = (count: 1 | 10) => {
    if (pulling) return;
    const cost = banner === 'standard' ? count : count * 160;
    if (banner === 'standard' && save.recruitmentTickets < count) {
      setNotice({ message: t('Not enough Recruitment Tickets.'), success: false });
      return;
    }
    if (banner !== 'standard' && save.summoningCrystals < cost) {
      setNotice({ message: t('Not enough Summoning Crystals.'), success: false });
      return;
    }
    setPulling(true);
    setRevealed(false);
    setPullResults([]);
    let next = { ...save };
    const results: PullResult[] = [];
    for (let i = 0; i < count; i += 1) {
      const summonBanner = banner === 'standard' ? 'standard' : banner === 'limited' ? 'featured' : 'mythic';
      const result = summonCard(summonBanner, next, starterOwned);
      next = result.save;
      results.push(result);
    }
    if (banner === 'standard') next.recruitmentTickets -= count;
    else next.summoningCrystals -= cost;
    commitSave(next);
    setPullResults(results);
    setNotice({ message: count === 1 ? t('The portal has answered…') : `${t('The portal has answered:')} ${count} ${t('cards summoned.')}`, success: true });
    window.setTimeout(() => { setRevealed(true); setPulling(false); }, count === 1 ? 1750 : 2400);
  };

  return (
    <section className="shop-screen">
      <ScreenHeader
        title={t("The Gilded Exchange")}
        subtitle={t("Trade resources and call new relics from beyond the veil")}
        onBack={onBack}
        rightSlot={<div className="shop-wallet" aria-label={t("Your resources")}><span className="shop-wallet-coin">◈</span><span><strong>{formatShopNumber(save.emberCoins)}</strong><small>{t('Ember Coins')}</small></span></div>}
      />

      <section className="shop-resource-strip" aria-label={t("Resource inventory")}>
        <div className="shop-resource"><span className="shop-resource-icon">🎟️</span><span><strong>{formatShopNumber(save.recruitmentTickets)}</strong><small>{t('Recruitment Tickets')}</small></span></div>
        <div className="shop-resource"><span className="shop-resource-icon">💎</span><span><strong>{formatShopNumber(save.summoningCrystals)}</strong><small>{t('Summoning Crystals')}</small></span></div>
        <div className="shop-resource"><span className="shop-resource-icon">🔷</span><span><strong>{formatShopNumber(save.cardShards)}</strong><small>{t('Card Shards')}</small></span></div>
        <div className="shop-resource"><span className="shop-resource-icon">🧰</span><span><strong>{save.equipmentItems.length}</strong><small>{t('Equipment Pieces')}</small></span></div>
      </section>

      <nav className="shop-main-tabs" aria-label={t("Shop sections")}>
        <button type="button" className={mainTab === 'shop' ? 'shop-main-tab is-active' : 'shop-main-tab'} onClick={() => setMainTab('shop')}>🏪 {t("Shop")}</button>
        <button type="button" className={mainTab === 'recruitment' ? 'shop-main-tab is-active' : 'shop-main-tab'} onClick={() => setMainTab('recruitment')}>✦ {t("Recruitment")}</button>
      </nav>

      {notice && <div className={`shop-notice ${notice.success ? 'shop-notice--success' : 'shop-notice--error'}`} role="status"><span>{notice.success ? '✓' : '!'}</span>{notice.message}<button type="button" aria-label={t("Dismiss message")} onClick={() => setNotice(null)}>×</button></div>}

      {mainTab === 'shop' ? (
        <>
          <div className="shop-intro"><div><span className="shop-kicker">{t("MERCHANT STOCK")}</span><h2>{t("Trade wisely, traveller.")}</h2><p>{t("Useful supplies, sealed relic chests and recruitment materials. Stock refreshes daily.")}</p></div><div className="shop-stock-seal"><span>✦</span><strong>{t("DAILY")}</strong><small>{t("LIMITED STOCK")}</small></div></div>
          <div className="shop-toolbar" role="group" aria-label={t("Shop categories")}>
            {([['all', 'All wares'], ['recruitment', 'Recruitment'], ['materials', 'Materials']] as const).map(([id, label]) => <button key={id} type="button" className={`filter-chip ${filter === id ? 'filter-chip--active' : ''}`} aria-pressed={filter === id} onClick={() => setFilter(id)}>{t(label)}</button>)}
          </div>
          <div className="shop-item-grid">
            {visibleItems.map((item) => {
              const remaining = getRemainingStock(save, item);
              const canAfford = save.emberCoins >= item.price;
              const soldOut = remaining === 0;
              return <article className="shop-item-card fantasy-panel" key={item.id}>
                <div className="shop-item-card-top"><span className="shop-item-icon" aria-hidden="true">{item.icon}</span><span className="shop-item-stock">{soldOut ? t("SOLD OUT") : `${remaining} / ${item.dailyLimit} ${t("LEFT")}`}</span></div>
                <div className="shop-item-copy"><span className="shop-item-category">{t(item.category === "materials" ? "Materials" : "Recruitment")}</span><h3>{t(item.name)}</h3><p>{t(item.description)}</p></div>
                <div className="shop-item-reward">{t(item.rewardLabel)}</div>
                <div className="shop-item-footer"><span className="shop-item-price"><b>◈</b>{formatShopNumber(item.price)}</span><button type="button" className="fantasy-btn fantasy-btn--primary shop-buy-btn" disabled={soldOut || !canAfford} onClick={() => handlePurchase(item)}>{soldOut ? t('Sold Out') : canAfford ? t('Purchase') : t('Not Enough')}</button></div>
              </article>;
            })}
          </div>
          {chestReward && <div className="shop-reveal-panel"><span>✧ {t("CHEST OPENED")} ✧</span><strong>{chestReward}</strong><small>{t("Added to your prototype equipment inventory.")}</small></div>}
        </>
      ) : (
        <>
          <div className="shop-intro recruitment-intro"><div><span className="shop-kicker">{t("THE SUMMONING SANCTUM")}</span><h2>{t("Fate favours the bold.")}</h2><p>{t("Choose a recruitment gate and discover cards for your collection.")}</p></div><div className="shop-stock-seal"><span>✧</span><strong>{t("GACHA")}</strong><small>{t("SUMMON")}</small></div></div>
          <div className="recruitment-banner-tabs" role="tablist" aria-label={t("Recruitment banners")}>
            <button type="button" role="tab" aria-selected={banner === 'standard'} className={banner === 'standard' ? 'recruitment-banner-tab is-active' : 'recruitment-banner-tab'} onClick={() => { setBanner('standard'); setPullResults([]); setRevealed(false); }}>{t("Standard Recruitment")}</button>
            <button type="button" role="tab" aria-selected={banner === 'premium'} className={banner === 'premium' ? 'recruitment-banner-tab is-active' : 'recruitment-banner-tab'} onClick={() => { setBanner('premium'); setPullResults([]); setRevealed(false); }}>{t("Premium Recruitment")}</button>
            <button type="button" role="tab" aria-selected={banner === 'limited'} className={banner === 'limited' ? 'recruitment-banner-tab is-active' : 'recruitment-banner-tab'} onClick={() => { setBanner('limited'); setPullResults([]); setRevealed(false); }}>{t("🎄 Christmas Event")}</button>
          </div>
          <div className={`summon-panel fantasy-panel summon-panel--${banner}`}>
              <div className="summon-art-mark">{banner === 'standard' ? '✧' : '✺'}</div>
              <div className="summon-copy"><span className="shop-kicker">{t(banner === 'standard' ? 'THE WAYFARER GATE' : banner === 'limited' ? 'CHRISTMAS FESTIVAL' : 'THE CELESTIAL GATE')}</span><h2>{t(banner === 'standard' ? 'Standard Recruitment' : banner === 'limited' ? 'Christmas Recruitment' : 'Premium Recruitment')}</h2><p>{t(banner === 'standard' ? 'A balanced pool of the current catalogue. Spend Recruitment Tickets to summon.' : banner === 'limited' ? '12 exclusive winter festival cards. Spend Summoning Crystals to summon.' : 'Spend Summoning Crystals to summon.')}</p><div className="summon-odds"><span>{t("Common")} {'55%'}</span><span>{t("Rare")} {'28%'}</span><span>{t("Epic")} {'12%'}</span><span>{t("Legendary")} {'4%'}</span><span>{t("Mythic")} {'1%'}</span></div></div>
              <div className="summon-actions"><button type="button" className="fantasy-btn fantasy-btn--primary" disabled={pulling || (banner === 'standard' ? save.recruitmentTickets < 1 : save.summoningCrystals < 160)} onClick={() => handleSummon(1)}>{t("Summon ×1")} <small>{banner === 'standard' ? t('1 Ticket') : t('160 Crystals')}</small></button><button type="button" className="fantasy-btn fantasy-btn--ghost" disabled={pulling || (banner === 'standard' ? save.recruitmentTickets < 10 : save.summoningCrystals < 1600)} onClick={() => handleSummon(10)}>{t("Summon ×10")} <small>{banner === 'standard' ? t('10 Tickets') : t('1,600 Crystals')}</small></button></div>
            </div>
          {banner === 'limited' && <section aria-label={t('Christmas featured cards')} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(100px,1fr))',gap:10,margin:'12px 0'}}>
            {cardDefinitionsV1.filter(card => card.id.startsWith('xmas-')).map(card => <div key={card.id} style={{position:'relative',borderRadius:12,overflow:'hidden',background:'#163a31',padding:10,textAlign:'center',color:'#fff4d5'}}>
              <ChristmasFrame />
              <CardArtwork cardId={card.id} cardName={card.name} />
              <strong style={{display:'block',position:'relative',zIndex:6}}>{card.name}</strong>
              <small style={{position:'relative',zIndex:6}}>{t(RARITY_LABELS[card.rarity])}</small>
            </div>)}
          </section>}
          {pulling && <div className="recruitment-stage shop-summon-stage"><div className="recruitment-orbit orbit-one"/><div className="recruitment-orbit orbit-two"/><div className="recruitment-sigil">✦</div><div className="recruitment-stage-copy"><small>{t("THE PORTAL IS OPEN")}</small><h2>{t("Fate is choosing…")}</h2><p>{t("Your cards are crossing the veil.")}</p></div></div>}
          {pullResults.length > 0 && <section className={`recruitment-results ${revealed ? 'is-visible' : ''}`} aria-live="polite">
            <div className="recruitment-results__head"><div><small>{t("THE PORTAL HAS SPOKEN")}</small><h2>{revealed ? t('Your recruited cards') : t('Summoning…')}</h2></div>{!revealed && <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={() => { setRevealed(true); setPulling(false); }}>{t("SKIP")}</button>}</div>
            <div className={`recruitment-result-grid ${pullResults.length === 1 ? 'one-result' : ''}`}>{pullResults.map((result, index) => <article key={`${result.card.id}-${index}`} className={`recruitment-result-card ${revealed ? 'flipped' : ''}`} style={{ '--rarity-glow': ({common:'#a8b3c7',rare:'#55c8ff',epic:'#c084fc',legendary:'#f6bd4b',mythic:'#ff6b9a'} as Record<string,string>)[result.card.rarity], animationDelay: `${index * 130}ms` } as CSSProperties}><div className="recruitment-card-inner"><div className="recruitment-card-back"><span>✧</span><small>{t("ETERNAL REALMS")}</small></div><div className="recruitment-card-front"><div className="recruitment-card-art"><CardArtwork cardId={result.card.id} cardName={result.card.name}/></div><b>{result.card.name}</b><small>{t(RARITY_LABELS[result.card.rarity])} · {t(result.card.element.charAt(0).toUpperCase()+result.card.element.slice(1))}</small>{result.convertedToShards > 0 && <small className="recruitment-duplicate">{t("DUPLICATE")} · +{result.convertedToShards} {t("SHARDS")}</small>}</div></div></article>)}</div>
            {revealed && <button type="button" className="fantasy-btn fantasy-btn--primary" onClick={() => setPullResults([])}>{t("CLAIM REWARDS")}</button>}
          </section>}
          <p className="shop-prototype-note">{t('Recruitment is a local prototype. Summoned card IDs and quantities are saved in this browser; pity carry-over, event pools and server/account sync will be implemented in a later phase.')}</p>
        </>
      )}
      <p className="shop-prototype-note">{t('Prototype economy: browser-local saving only. Ember Coins are a starter test balance; Adventure rewards and account-wide saving are not connected yet.')}</p>
    </section>
  );
}
