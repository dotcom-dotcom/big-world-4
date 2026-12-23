import { useEffect, useState, type ReactElement } from 'react';
import { cardDefinitionsV1, type CardDefinitionV1 } from '../../data/cardCatalogue.ts';
import { RARITY_LABELS } from '../../engine/cardRules.ts';
import { useI18n } from '../../i18n.tsx';
import { AdventureCardEffects } from '../cards/AdventureCardEffects.tsx';
import { CardArtwork } from '../cards/CardArtwork.tsx';

interface AdventureDeckModalProps {
  cardIds: readonly string[];
  onClose: () => void;
}
interface DeckEntry { card: CardDefinitionV1; quantity: number; }

function countRunCards(cardIds: readonly string[]): DeckEntry[] {
  const counts = new Map<string, number>();
  for (const id of cardIds) counts.set(id, (counts.get(id) ?? 0) + 1);
  return [...counts.entries()].flatMap(([id, quantity]) => {
    const card = cardDefinitionsV1.find(item => item.id === id);
    return card ? [{ card, quantity }] : [];
  });
}

export function AdventureDeckModal({ cardIds, onClose }: AdventureDeckModalProps): ReactElement {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); onClose(); }
    };
    window.addEventListener('keydown', close, true);
    return () => window.removeEventListener('keydown', close, true);
  }, [onClose]);
  const entries = countRunCards(cardIds);
  const selected = entries.find(entry => entry.card.id === selectedId) ?? entries[0];
  const elementName = (element: string) => t(element.charAt(0).toUpperCase() + element.slice(1));
  const typeName = (type: string) => t(type.charAt(0).toUpperCase() + type.slice(1));

  return (
    <div className="adv-deck-book-backdrop" onClick={onClose} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    }}>
      <section className="adv-deck-book" role="dialog" aria-modal="true" aria-labelledby="adv-deck-book-title"
        onClick={(event) => event.stopPropagation()}>
        <header className="adv-deck-book__header">
          <div>
            <span className="adv-deck-book__eyebrow">{t('Adventure Mode')}</span>
            <h2 id="adv-deck-book-title">{t('Run Deck')}</h2>
            <p>{cardIds.length} {t('cards')} · {entries.length} {t('distinct cards')}</p>
          </div>
          <button type="button" className="adv-deck-book__close" onClick={onClose} aria-label={t('Close')}>×</button>
        </header>
        <div className="adv-deck-book__body">
          {selected ? (
            <section className="adv-deck-book__detail" data-element={selected.card.element} data-rarity={selected.card.rarity}>
              <div className="adv-deck-book__detail-art">
                <AdventureCardEffects element={selected.card.element} rarity={selected.card.rarity} />
                <CardArtwork cardId={selected.card.id} cardName={selected.card.name} />
                <span className="adv-deck-book__energy">{t('Energy')}: {selected.card.energyCost}</span>
              </div>
              <div className="adv-deck-book__detail-copy">
                <div className="adv-deck-book__badges">
                  <span>{elementName(selected.card.element)}</span>
                  <span>{t(RARITY_LABELS[selected.card.rarity])}</span>
                  <span>{typeName(selected.card.cardType)}</span>
                  <b>×{selected.quantity}</b>
                </div>
                <h3>{selected.card.name}</h3>
                <p className="adv-deck-book__effect">{t(selected.card.effectText)}</p>
                <blockquote>{t(selected.card.loreText)}</blockquote>
              </div>
            </section>
          ) : <p className="adv-deck-book__empty">{t('No cards in this run.')}</p>}
          <div className="adv-deck-book__grid" aria-label={t('Cards in this run')}>
            {entries.map(({ card, quantity }) => (
              <button key={card.id} type="button"
                className={'adv-deck-book__tile' + (selected?.card.id === card.id ? ' is-selected' : '')}
                data-element={card.element} data-rarity={card.rarity}
                aria-pressed={selected?.card.id === card.id}
                onClick={() => setSelectedId(card.id)}>
                <span className="adv-deck-book__tile-art">
                  <AdventureCardEffects element={card.element} rarity={card.rarity} />
                  <CardArtwork cardId={card.id} cardName={card.name} />
                </span>
                <span className="adv-deck-book__tile-name">{card.name}</span>
                <span className="adv-deck-book__tile-meta">{elementName(card.element)} · {t(RARITY_LABELS[card.rarity])}</span>
                <span className="adv-deck-book__tile-count">×{quantity}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
