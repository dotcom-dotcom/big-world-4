
import { Suspense, lazy, useEffect, useMemo, useState, type ReactElement, type CSSProperties } from 'react';
import { CARD_CATALOGUE } from './data/cardCatalogue.ts';
import { getCollectionSummary } from './engine/cardRules.ts';
import { completeStarterRecruitment, loadStarterProgress, openStarterPack, saveStarterProgress, type StarterPackId } from './engine/starterRecruitment.ts';
import { loadSettings, saveSettings } from './engine/settingsStorage.ts';
import { loadShopSave, saveShopSave } from './engine/shopStorage.ts';








import type { ScreenId } from './types/navigation.ts';
import type { GameSettings } from './types/settings.ts';
import { RealmIllustration } from './components/common/RealmIllustration.tsx';
import { InstallApp } from './components/common/InstallApp.tsx';
import { LanguageProvider, useI18n } from './i18n.tsx';


const AdventureScreen = lazy(() => import('./screens/AdventureScreen.tsx').then(({ AdventureScreen }) => ({ default: AdventureScreen })));
const CollectionScreen = lazy(() => import('./screens/CollectionScreen.tsx').then(({ CollectionScreen }) => ({ default: CollectionScreen })));
const DeckBuilderScreen = lazy(() => import('./screens/DeckBuilderScreen.tsx').then(({ DeckBuilderScreen }) => ({ default: DeckBuilderScreen })));
const MainMenuScreen = lazy(() => import('./screens/MainMenuScreen.tsx').then(({ MainMenuScreen }) => ({ default: MainMenuScreen })));
const SettingsScreen = lazy(() => import('./screens/SettingsScreen.tsx').then(({ SettingsScreen }) => ({ default: SettingsScreen })));
const StarterRecruitmentScreen = lazy(() => import('./screens/StarterRecruitmentScreen.tsx').then(({ StarterRecruitmentScreen }) => ({ default: StarterRecruitmentScreen })));
const ArenaScreen = lazy(() => import('./screens/ArenaScreen.tsx').then(({ ArenaScreen }) => ({ default: ArenaScreen })));
const ShopScreen = lazy(() => import('./screens/ShopScreen.tsx').then(({ ShopScreen }) => ({ default: ShopScreen })));

function AppContent(): ReactElement {
  const { language, setLanguage, t } = useI18n();
  const [started, setStarted] = useState(false);
  const [entering, setEntering] = useState(false);
  useEffect(() => {
    if (!entering) return;
    const timer = window.setTimeout(() => {
      setStarted(true);
      setEntering(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [entering]);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('menu');
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [starterProgress, setStarterProgress] = useState(() => loadStarterProgress());
  const [shopSave, setShopSave] = useState(() => loadShopSave());
  const collection = useMemo(() => CARD_CATALOGUE.map((item) => ({
    ...item,
    quantity: (starterProgress.ownedQuantities[item.card.id] ?? 0) + (shopSave.recruitedCards[item.card.id] ?? 0),
  })), [starterProgress.ownedQuantities, shopSave.recruitedCards]);
  const ownedQuantities = useMemo(
    () => Object.fromEntries(collection.map((item) => [item.card.id, item.quantity])),
    [collection],
  );
  const summary = useMemo(() => getCollectionSummary(collection), [collection]);

  useEffect(() => { saveSettings(settings); }, [settings]);
  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented && activeScreen !== 'menu' && activeScreen !== 'arena') {
        // Dialogs must close before leaving the current screen.
        if (document.querySelector('[role="dialog"][aria-modal="true"], [role="alertdialog"]')) return;
        setActiveScreen('menu');
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [activeScreen]);

  return (
    <div className={`app-shell ${activeScreen === 'menu' ? 'home-atmosphere' : ''}`}>

      <div className="app-language-switcher" role="group" aria-label="Language / Ngôn ngữ">
        <span>LANG</span>
        <button type="button" className={language === "vi" ? "is-active" : ""} aria-pressed={language === "vi"} onClick={() => setLanguage("vi")}>VI</button>
        <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
      </div>
      <div className="install-app-entry"><InstallApp /></div>
      {!started ? (
        <main className={`title-screen ${entering ? 'title-screen--entering' : ''}`}>
          <div className="title-screen__sigil" aria-hidden="true">✧</div>
          <p className="title-screen__eyebrow">{t('Cartoon Fantasy Card RPG')}</p>
          <h1>LEGENDS OF THE<br />ETERNAL DECK</h1>
          <p className="title-screen__tagline">{t('Master the seven primal elements')}</p>
          <button className="title-screen__enter" type="button" disabled={entering} onClick={() => setEntering(true)}>
            {language === 'vi' ? 'BẮT ĐẦU' : 'ENTER GAME'} <span aria-hidden="true">→</span>
          </button>
        </main>
      ) : !starterProgress.completed ? (
        <Suspense fallback={<div className="screen-loading" role="status">{language === 'vi' ? 'Đang mở hành trình...' : 'Loading your journey...'}</div>}>
          <StarterRecruitmentScreen progress={starterProgress}
            onOpenPack={(packId: StarterPackId) => setStarterProgress(openStarterPack(starterProgress, packId))}
            onContinue={() => { const next = completeStarterRecruitment(starterProgress); saveStarterProgress(next); setStarterProgress(next); }} />
        </Suspense>
      ) : <div key={activeScreen} className={`screen-enter screen-enter--${activeScreen}`} data-motion={settings.reducedMotion ? 'off' : settings.animationSpeed}>
        <Suspense fallback={<div className="screen-loading" role="status">{language === 'vi' ? 'Đang tải khu vực...' : 'Loading area...'}</div>}>
          {activeScreen !== 'menu' && <div className="screen-transition" aria-hidden="true">
            <div className="screen-transition__rings"><i /><i /><i /></div>
            <div className="screen-transition__sparks">
              {Array.from({ length: 24 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}
            </div>
            <div className="screen-transition__sigil">{({ collection: '♜', 'deck-builder': '✦', adventure: '⚔', shop: '✧', arena: '⚔', settings: '⚙', menu: '✦' })[activeScreen]}</div>
            <div className="screen-transition__name">{(language === 'vi'
              ? { collection: 'Bộ sưu tập', 'deck-builder': 'Xây dựng bộ bài', adventure: 'Phiêu lưu', shop: 'Thương hội Hoàng Kim', arena: 'Đấu trường', settings: 'Cài đặt' }
              : { collection: 'Collection', 'deck-builder': 'Deck Builder', adventure: 'Adventure', shop: 'Shop', arena: 'Arena', settings: 'Settings' })[activeScreen]}</div>
          </div>}
          <RealmIllustration screen={activeScreen} />
          {activeScreen === 'menu' && <MainMenuScreen settings={settings} onSettingsChange={setSettings} totalUniqueCards={summary.uniqueOwned} totalOwnedCopies={summary.totalCopies} totalAvailableCards={CARD_CATALOGUE.length} onEarnCoins={(amount) => {
            const current = loadShopSave();
            const next = { ...current, emberCoins: current.emberCoins + amount };
            saveShopSave(next);
            setShopSave(next);
          }} onNavigate={setActiveScreen} />}
          {activeScreen === 'collection' && <CollectionScreen items={collection} onBack={() => setActiveScreen('menu')} />}
          {activeScreen === 'adventure' && (
            <AdventureScreen ownedQuantities={ownedQuantities} onEarnCoins={(amount) => {
              const current = loadShopSave();
              const next = { ...current, emberCoins: current.emberCoins + amount };
              saveShopSave(next);
              setShopSave(next);
            }} onBack={() => setActiveScreen('menu')} />
          )}
          {activeScreen === 'deck-builder' && <DeckBuilderScreen items={collection} onBack={() => setActiveScreen('menu')} />}
          {activeScreen === 'arena' && <ArenaScreen onBack={() => setActiveScreen('menu')} />}
          {activeScreen === 'shop' && <ShopScreen starterOwned={starterProgress.ownedQuantities} onSaveChange={setShopSave} onBack={() => setActiveScreen('menu')} />}
          {activeScreen === 'settings' && <SettingsScreen settings={settings} onChange={setSettings} onBack={() => setActiveScreen('menu')} />}
        </Suspense>
      </div>}
    </div>
  );
}
export default App;
export function App(): ReactElement {
  return <LanguageProvider><AppContent /></LanguageProvider>;
}
