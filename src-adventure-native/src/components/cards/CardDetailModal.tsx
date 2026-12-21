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
import { useEffect, type ReactElement } from 'react';
import { RARITY_COPY_LIMITS, RARITY_LABELS } from '../../engine/cardRules.ts';
import type { OwnedCard } from '../../types/card.ts';
import { ElementIcon } from '../icons/FantasyIcons.tsx';
import { CardArtwork } from './CardArtwork.tsx';

interface CardDetailModalProps {
  item: OwnedCard | null;
  onClose: () => void;
}

export function CardDetailModal({ item, onClose }: CardDetailModalProps): ReactElement | null {
  const { t } = useI18n();
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const { card, quantity } = item;
  const copyLimit = RARITY_COPY_LIMITS[card.rarity];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-detail-title"
      onClick={onClose}
    >
      <div
        className="card-frame card-frame--modal card-frame--action"
      data-element={card.element}
        data-rarity={card.rarity}
        style={card.element === "fire" && !card.id.startsWith("xmas-") ? { clipPath: fireCardCutout(card.rarity) } : undefined}
      onClick={(event) => event.stopPropagation()}
      >
          {card.id.startsWith("xmas-") && <ChristmasFrame />}
          {card.element === "fire" && !card.id.startsWith("xmas-") && <FireScorchedEdge rarity={card.rarity} />}
          <div className="card-inner-bezel card-detail-inner">
          <div className="card-detail-heading">
            <span className="energy-crystal" title={`${t("Energy Cost")}: ${card.energyCost}`}>
              {card.energyCost}
            </span>
            <div className="card-detail-title-group">
              <h2 id="card-detail-title" className="card-name">{card.name}</h2>
              <div className="card-meta-line">
                <span className="card-element-pill" data-element={card.element}>
                  <ElementIcon element={card.element} size={13} />
                  <span>{t(card.element.charAt(0).toUpperCase() + card.element.slice(1))}</span>
                </span>
                <span className="card-type-tag">{t(card.cardType.charAt(0).toUpperCase() + card.cardType.slice(1))}</span>
                <span className={`card-rarity-label rarity-${card.rarity}`}>
                  <span className="card-rarity-dot" aria-hidden="true" />
                  {t(RARITY_LABELS[card.rarity])}
                </span>
              </div>
            </div>
            <button type="button" className="fantasy-btn fantasy-btn--ghost" onClick={onClose}>
              {t('Close')}
            </button>
          </div>

          <div className="card-art-box card-art-box--modal" style={{ position: 'relative' }}>
            {card.element === 'fire' && <FireEmbers rarity={card.rarity} />}
            {card.element === 'water' && <WaterMist rarity={card.rarity} />}
            {card.element === 'dark' && <ShadowMist rarity={card.rarity} />}
            {card.element === 'lightning' && <LightningStorm rarity={card.rarity} />}
            {card.element === 'light' && <LightRadiance rarity={card.rarity} />}
            {card.element === 'earth' && <EarthFloat rarity={card.rarity} />}
            {card.element === 'nature' && <NatureBreeze rarity={card.rarity} />}
          <CardArtwork cardId={card.id} cardName={card.name} />
          </div>

          <section className="card-detail-section" aria-labelledby="card-effect-heading">
            <h3 id="card-effect-heading">{t('Card Effect')}</h3>
            <p className="card-skill-text">{t(card.effectText)}</p>
          </section>

          <blockquote className="card-lore-quote">
            “{t(card.loreText)}”
          </blockquote>

          <div className="card-stats-footer card-detail-footer">
            <span className="stat-chip">{t("Owned:")} ×{quantity}</span>
            <span className="stat-chip">{t("Copy limit:")} {copyLimit}</span>
            <span className="stat-chip">{card.id}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
