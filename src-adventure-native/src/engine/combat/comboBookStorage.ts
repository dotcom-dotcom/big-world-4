import { COMBO_RECIPES } from './comboCatalogue.ts';
const STORAGE_KEY='eternal_deck_combo_discoveries_v1';
export function loadDiscoveredCombos(): string[] {
  try {
    const raw=window.localStorage.getItem(STORAGE_KEY);
    if(!raw)return [];
    const parsed: unknown=JSON.parse(raw);
    if(!Array.isArray(parsed))return [];
    const allowed=new Set(COMBO_RECIPES.map(recipe=>recipe.id));
    return [...new Set(parsed.filter((id):id is string=>typeof id==='string'&&allowed.has(id)))];
  } catch { return []; }
}
export function recordDiscoveredCombo(id:string): string[] {
  if(!COMBO_RECIPES.some(recipe=>recipe.id===id))return loadDiscoveredCombos();
  const next=[...new Set([...loadDiscoveredCombos(),id])];
  try{window.localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch{/* keep session active */}
  return next;
}
