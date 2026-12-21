import { ChristmasFrame } from './ChristmasFrame.tsx';
import { FireScorchedEdge, fireCardCutout } from './FireScorchedEdge.tsx';
import { NatureBreeze } from './NatureBreeze.tsx';
import { EarthFloat } from './EarthFloat.tsx';
import { LightRadiance } from './LightRadiance.tsx';
import { LightningStorm } from './LightningStorm.tsx';
import { FireEmbers } from './FireEmbers.tsx';
import { WaterMist } from './WaterMist.tsx';
import { ShadowMist } from './ShadowMist.tsx';
import { useI18n } from '../../i18n.tsx';
import type { ReactElement } from 'react';
import { RARITY_LABELS } from '../../engine/cardRules.ts';
import type { OwnedCard } from '../../types/card.ts';
import { ElementIcon } from '../icons/FantasyIcons.tsx';
import { CardArtwork } from './CardArtwork.tsx';

interface CardViewProps {
  item: OwnedCard;
  onInspect: (item: OwnedCard) => void;
}

export function CardView({ item, onInspect }: CardViewProps): ReactElement {
  const { t } = useI18n();
  const { card, quantity } = item;

  return (
    <button
      type="button"
      className={`card-frame card-frame--action ${quantity > 0 ? "card-frame--owned" : "card-frame--unowned"}`}
      data-element={card.element}
      data-rarity={card.rarity}
      style={card.element === "fire" && !card.id.startsWith("xmas-") ? { clipPath: fireCardCutout(card.rarity) } : undefined}
      onClick={() => onInspect(item)}
      aria-label={`${card.name}, ${t(card.element.charAt(0).toUpperCase()+card.element.slice(1))} ${t(RARITY_LABELS[card.rarity])} ${t(card.cardType.charAt(0).toUpperCase()+card.cardType.slice(1))}, ${t("cost")} ${card.energyCost}. ${t(card.effectText)}`}
    >
      {card.id.startsWith("xmas-") && <ChristmasFrame />}
          {card.element === "fire" && !card.id.startsWith("xmas-") && <FireScorchedEdge rarity={card.rarity} />}
      <span
        className="card-energy-cost-badge"
        title={`${t("Energy Cost")}: ${card.energyCost}`}
        aria-hidden="true"
      >
        {card.energyCost}
      </span>
        <div className="card-inner-bezel">
        <div className="card-top-bar">
          <span className="card-element-pill" data-element={card.element}>
            <ElementIcon element={card.element} size={13} />
            <span>{t(card.element.charAt(0).toUpperCase() + card.element.slice(1))}</span>
          </span>
          <span
            className={`card-quantity-pill ${quantity === 0 ? 'card-quantity-pill--unowned' : ''}`}
            title={quantity > 0 ? t('Owned copies') : t('Not yet recruited')}
          >
            {quantity > 0 ? `×${quantity}` : t('UNOWNED')}
          </span>
        </div>

        <div className="card-art-box" style={{ position: 'relative' }}>
            {card.element === 'fire' && <FireEmbers rarity={card.rarity} />}
            {card.element === 'water' && <WaterMist rarity={card.rarity} />}
            {card.element === 'dark' && <ShadowMist rarity={card.rarity} />}
            {card.element === 'lightning' && <LightningStorm rarity={card.rarity} />}
            {card.element === 'light' && <LightRadiance rarity={card.rarity} />}
            {card.element === 'earth' && <EarthFloat rarity={card.rarity} />}
            {card.element === 'nature' && <NatureBreeze rarity={card.rarity} />}
          <CardArtwork cardId={card.id} cardName={card.name} />
        </div>

        <div className="card-title-row">
          <h3 className="card-name">{card.name}</h3>
          <span className="card-type-tag">{t(card.cardType.charAt(0).toUpperCase() + card.cardType.slice(1))}</span>
        </div>

        <div className="card-effect-box">
          <span className="card-skill-label">{t('Card Effect')}</span>
          <p className="card-skill-text">{t(card.effectText)}</p>
        </div>

        <div className="card-bottom-row">
          <span className={`card-rarity-label rarity-${card.rarity}`}>
            <span className="card-rarity-dot" aria-hidden="true" />
            {t(RARITY_LABELS[card.rarity])}
          </span>
          <span className="card-inspect-hint">{t('Inspect card ↗')}</span>
        </div>
      </div>
    </button>
  );
}
