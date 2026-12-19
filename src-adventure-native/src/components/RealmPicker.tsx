import { useI18n } from '../i18n.tsx';
import type { GameSettings } from '../types/settings.ts';

export function RealmPicker({settings,onChange}:{settings:GameSettings;onChange:(next:GameSettings)=>void}) {
  const {t}=useI18n();
  return <section className="fantasy-panel realm-settings">
    <h2>{t('Animated background')}</h2><p>{t('Choose a landscape for the game')}</p>
    <div className="realm-options">
      {([['mountains','Mountains and river','/realm-landscape.svg'],['forest','Forest','/realm-forest.svg'],['ocean','Ocean','/realm-ocean.svg'],['off','No landscape','']] as const).map(([id,label,image])=>
        <button type="button" key={id} className={'realm-option '+(settings.background===id?'is-selected':'')} aria-pressed={settings.background===id} onClick={()=>onChange({...settings,background:id})}>
          <span className="realm-preview" style={image?{backgroundImage:'url('+image+')'}:undefined}/><strong>{t(label)}</strong>{settings.background===id&&<span className="realm-check" aria-hidden="true">✓</span>}
        </button>)}
    </div>
  </section>;
}
