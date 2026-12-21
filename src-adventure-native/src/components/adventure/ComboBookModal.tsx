import type { ReactElement } from 'react';
import { useI18n } from '../../i18n.tsx';
import type { ElementType } from '../../types/card.ts';
import { ElementIcon } from '../icons/FantasyIcons.tsx';
import { COMBO_RECIPES } from '../../engine/combat/comboCatalogue.ts';
interface Props { discoveredIds: readonly string[]; onClose: () => void; }
const ELEMENT_NAMES:Record<ElementType,string>={fire:'Fire',water:'Water',nature:'Nature',lightning:'Lightning',earth:'Earth',light:'Light',dark:'Dark',noel:'Noel'};
export function ComboBookModal({discoveredIds,onClose}:Props):ReactElement {
 const {t}=useI18n();
 return <div className="adv-combo-overlay" role="presentation" onClick={onClose}>
  <section className="fantasy-panel adv-combo-dialog" role="dialog" aria-modal="true" aria-label={t('Combo Book')} onClick={event=>event.stopPropagation()}>
   <header className="adv-combo-header"><div>
    <span className="adv-combo-eyebrow">{t('FIELD NOTES')}</span>
    <h2>📖 {t('Combo Book')}</h2>
    <p>{t('Play two matching elements in sequence during the same turn to unleash bonus damage.')}</p>
    <small>{discoveredIds.length} / {COMBO_RECIPES.length} {t('combos discovered')}</small>
   </div><button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={onClose} aria-label={t('Close')}>✕</button></header>
   <div className="adv-combo-grid">{COMBO_RECIPES.map(recipe=>{
    const discovered=discoveredIds.includes(recipe.id);
    return <article className={'adv-combo-entry '+(discovered?'is-discovered':'')} key={recipe.id}>
     <div className="adv-combo-entry__top">
      <span className="adv-combo-entry__status">{discovered?'✦ '+t('Discovered'):'◇ '+t('Not triggered yet')}</span>
      <strong>⚡ +{recipe.bonusDamage} {t('bonus damage')}</strong>
     </div>
     <h3>{t(recipe.name)}</h3>
     <div className="adv-combo-sequence">
      <span className="adv-combo-element"><ElementIcon element={recipe.firstElement} size={23}/><b>{t(ELEMENT_NAMES[recipe.firstElement])}</b></span>
      <span className="adv-combo-arrow" aria-hidden="true">→</span>
      <span className="adv-combo-element"><ElementIcon element={recipe.secondElement} size={23}/><b>{t(ELEMENT_NAMES[recipe.secondElement])}</b></span>
     </div>
     <p>{t(recipe.description)}</p>
    </article>;
   })}</div>
   <footer className="adv-combo-footer">⚔ {t('Cards must be played consecutively. Only one combo can trigger per turn.')}</footer>
  </section>
 </div>;
}
