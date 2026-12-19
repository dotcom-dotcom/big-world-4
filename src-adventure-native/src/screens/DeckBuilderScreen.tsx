import { useI18n } from '../i18n.tsx';
import {useMemo,useState,type ReactElement} from 'react';
import {CardView} from '../components/cards/CardView.tsx';
import {ScreenHeader} from '../components/common/ScreenHeader.tsx';
import {filterAndSortCollection,RARITY_LABELS,MAX_DECK_BUILDER_SIZE} from '../engine/cardRules.ts';
import {canAddCard,getDeckCardCounts,loadDeckStore,saveDeckStore,validateDeck,type DeckStore,type SavedDeck} from '../engine/deckStorage.ts';
import type {CollectionFilter,ElementType,OwnedCard,RarityType} from '../types/card.ts';
interface Props{items:readonly OwnedCard[];onBack:()=>void;}
const ELEMENTS:readonly ElementType[]=['fire','water','nature','lightning','earth','light','dark'];
const RARITIES:readonly RarityType[]=['common','rare','epic','legendary','mythic'];
const INITIAL:CollectionFilter={search:'',element:'all',rarity:'all',cardType:'all',sortBy:'rarity'};
const makeDeck=(n:number):SavedDeck=>({id:`deck-${Date.now()}-${n}`,name:`New Deck ${n}`,cardIds:[],updatedAt:Date.now()});
export function DeckBuilderScreen({items,onBack}:Props):ReactElement{
 const {t}=useI18n();
 const [store,setStore]=useState<DeckStore>(()=>loadDeckStore());const [filter,setFilter]=useState(INITIAL);const [notice,setNotice]=useState('');
 const deck=store.decks.find(d=>d.id===store.activeDeckId)??null;
 const ownedItems=useMemo(()=>items.filter(item=>item.quantity>0),[items]);
 const visible=useMemo(()=>filterAndSortCollection(ownedItems,filter),[ownedItems,filter]);
 const owned=new Map(items.map(i=>[i.card.id,i.quantity]));const rarities=new Map(items.map(i=>[i.card.id,i.card.rarity]));
 const counts=useMemo(()=>getDeckCardCounts(deck?.cardIds??[]),[deck?.cardIds]);const errors=deck?validateDeck(deck.cardIds,rarities,owned):[];
 const complete=Boolean(deck&&deck.cardIds.length>0&&deck.cardIds.length<=MAX_DECK_BUILDER_SIZE&&!errors.length);
 const persist=(s:DeckStore)=>{setStore(s);saveDeckStore(s);};
 const update=(fn:(d:SavedDeck)=>SavedDeck)=>{if(deck)persist({...store,decks:store.decks.map(d=>d.id===deck.id?fn(d):d)});};
 const create=()=>{const d={...makeDeck(store.decks.length+1),name:`${t('New Deck')} ${store.decks.length+1}`};persist({decks:[...store.decks,d],activeDeckId:d.id});setNotice(t('Deck created — choose cards from your collection.'));};
 const add=(item:OwnedCard)=>{if(!deck)return;if(!canAddCard(item.card.id,item.card.rarity,deck.cardIds,item.quantity)){setNotice(t('Deck size or copy limit reached.'));return;}update(d=>({...d,cardIds:[...d.cardIds,item.card.id],updatedAt:Date.now()}));setNotice(item.card.name+' '+t('added.'));};
 const remove=(id:string)=>{if(!deck)return;const index=deck.cardIds.lastIndexOf(id);update(d=>({...d,cardIds:d.cardIds.filter((_,i)=>i!==index),updatedAt:Date.now()}));};
 const total=items.reduce((n,i)=>n+i.quantity,0);
 return <section className="deck-builder-screen"><div className="vault-rune-backdrop" aria-hidden="true"/>
 <ScreenHeader title={t("Deck Forge")} subtitle={t("Build any deck from 1 to 29 cards")} onBack={onBack} rightSlot={<div className="deck-header-actions"><span>{total} {t('owned copies')}</span><button type="button" className="fantasy-btn fantasy-btn--primary" onClick={create}>＋ {t("New Deck")}</button></div>}/>
 <div className="deck-workspace"><aside className="fantasy-panel deck-library-panel"><div className="deck-panel-heading"><div><small>{t("YOUR ARMORY")}</small><h2>{t("Saved Decks")}</h2></div><b>{store.decks.length}</b></div>
 {store.decks.length===0?<div className="deck-empty-library"><strong>{t("No decks forged yet")}</strong><p>{t("Create your first deck to begin.")}</p><button type="button" className="fantasy-btn fantasy-btn--primary" onClick={create}>{t("Forge First Deck")}</button></div>:store.decks.map(d=><button type="button" key={d.id} className={`deck-list-item ${d.id===deck?.id?'active':''}`} onClick={()=>persist({...store,activeDeckId:d.id})}><b>{d.name}</b><span>{d.cardIds.length}/29</span></button>)}
 {deck&&<button type="button" className="fantasy-btn fantasy-btn--ghost deck-delete" onClick={()=>{const ds=store.decks.filter(d=>d.id!==deck.id);persist({decks:ds,activeDeckId:ds[0]?.id??null});setNotice(t('Deck deleted.'));}}>{t("Delete Deck")}</button>}</aside>
 <div className="deck-editor-column">{!deck?<div className="fantasy-panel deck-empty-library"><h2>{t("Forge your first deck")}</h2><p>{t("Choose any number of cards up to 29 from your owned collection.")}</p><button className="fantasy-btn fantasy-btn--primary" onClick={create} type="button">{t("Create Deck")}</button></div>:<>
 <section className="fantasy-panel deck-overview-panel"><label htmlFor="deck-name">{t("DECK NAME")}</label><div className="deck-overview-top"><input id="deck-name" className="fantasy-input" value={deck.name} maxLength={28} onChange={e=>update(d=>({...d,name:e.target.value,updatedAt:Date.now()}))}/><strong className={complete?'ready':''}>{deck.cardIds.length}<small>/29</small></strong></div><div className="deck-progress-track"><span style={{width:`${Math.min(100,deck.cardIds.length/29*100)}%`}}/></div><p>{t("Copy limits: Common/Rare 3 · Epic 2 · Legendary/Mythic 1")}</p><div className="deck-overview-bottom"><span>{complete?t('✓ READY TO PLAY'):`${MAX_DECK_BUILDER_SIZE-deck.cardIds.length} ${t('slots remaining')}`}</span><button type="button" className="fantasy-btn fantasy-btn--primary" onClick={()=>{update(d=>({...d,updatedAt:Date.now()}));setNotice(complete?t('Deck saved — ready to play!'):t('Draft saved. Decks may contain any number of cards below 30.'));}}>{complete?t('Save Deck'):t('Save Draft')}</button></div></section>
 {notice&&<p className="deck-notice" role="status">{notice}</p>}
</>}</div></div>
 <section className="fantasy-panel deck-collection-panel"><div className="deck-panel-heading"><div><small>{t("YOUR ARMORY")}</small><h2>{t("Owned Cards")}</h2><p>{t("Choose from cards you have collected.")}</p></div><span className="deck-catalogue-count">{ownedItems.length} {t("available")}</span></div>
 <div className="deck-filter-toolbar"><input className="fantasy-input" type="search" placeholder={t("Search cards...")} value={filter.search} onChange={e=>setFilter(p=>({...p,search:e.target.value}))}/><select className="fantasy-select" value={filter.element} onChange={e=>setFilter(p=>({...p,element:e.target.value as CollectionFilter['element']}))}><option value="all">{t("All Elements")}</option>{ELEMENTS.map(v=><option key={v} value={v}>{t(v.charAt(0).toUpperCase()+v.slice(1))}</option>)}</select><select className="fantasy-select" value={filter.rarity} onChange={e=>setFilter(p=>({...p,rarity:e.target.value as CollectionFilter['rarity']}))}><option value="all">{t("All Rarities")}</option>{RARITIES.map(v=><option key={v} value={v}>{t(RARITY_LABELS[v])}</option>)}</select><select className="fantasy-select" value={filter.cardType} onChange={e=>setFilter(p=>({...p,cardType:e.target.value as CollectionFilter['cardType']}))}><option value="all">{t("All Types")}</option><option value="attack">{t("Attack")}</option><option value="skill">{t("Skill")}</option><option value="power">{t("Power")}</option><option value="spell">{t("Spell")}</option></select></div>
 <div className="deck-full-grid">{visible.map(item=>{const count=counts.get(item.card.id)??0;return <div className="deck-full-tile" key={item.card.id} data-element={item.card.element}><CardView item={item} onInspect={()=>{if(!deck)return;if(count)remove(item.card.id);else add(item);}}/>{count>0&&<span className="deck-full-tick" aria-label={t('Selected')}>✓{count>1?' ×'+count:''}</span>}{count>0&&<button type="button" className="deck-full-extra" disabled={!canAddCard(item.card.id,item.card.rarity,deck?.cardIds??[],item.quantity)} onClick={()=>add(item)} aria-label={item.card.name+' +1'}>+1</button>}</div>;})}</div></section></section>;
}
