import { FireScorchedEdge } from './FireScorchedEdge.tsx';
import { NatureBreeze } from './NatureBreeze.tsx';
import { EarthFloat } from './EarthFloat.tsx';
import { FireEmbers } from './FireEmbers.tsx';
import { WaterMist } from './WaterMist.tsx';
import { ShadowMist } from './ShadowMist.tsx';
import { LightningStorm } from './LightningStorm.tsx';
import { LightRadiance } from './LightRadiance.tsx';
import type { ElementType, RarityType } from '../../types/card.ts';

/** Artwork-only effects shared with the adventure hand and cast preview. */
export function AdventureCardEffects({ element, rarity }: { element: ElementType; rarity: RarityType }) {
  return <span aria-hidden="true" style={{ position: "absolute", inset: 0, display: "block", overflow: "hidden", borderRadius: "inherit", pointerEvents: "none", zIndex: 3 }}>
    {element === 'fire' && <FireScorchedEdge rarity={rarity} />}
    {element === 'fire' && <><FireEmbers rarity={rarity} /></>}
    {element === 'water' && <WaterMist rarity={rarity} />}
    {element === 'dark' && <ShadowMist rarity={rarity} />}
    {element === 'lightning' && <LightningStorm rarity={rarity} />}
    {element === 'light' && <LightRadiance rarity={rarity} />}
    {element === 'earth' && <EarthFloat rarity={rarity} />}
    {element === 'nature' && <NatureBreeze rarity={rarity} />}
  </span>;
}
