import type { ElementType } from '../../types/card.ts';
export interface ComboRecipe {
  id: string; name: string; firstElement: ElementType; secondElement: ElementType;
  bonusDamage: number; description: string;
}
export const COMBO_RECIPES: readonly ComboRecipe[] = [
  { id:'cinderbloom', name:'Cinderbloom', firstElement:'fire', secondElement:'nature', bonusDamage:6, description:'Play Fire, then Nature immediately after it in the same turn.' },
  { id:'verdant-current', name:'Verdant Current', firstElement:'nature', secondElement:'water', bonusDamage:5, description:'Play Nature, then Water immediately after it in the same turn.' },
  { id:'storm-tide', name:'Storm Tide', firstElement:'water', secondElement:'lightning', bonusDamage:6, description:'Play Water, then Lightning immediately after it in the same turn.' },
  { id:'magma-fracture', name:'Magma Fracture', firstElement:'earth', secondElement:'fire', bonusDamage:7, description:'Play Earth, then Fire immediately after it in the same turn.' },
  { id:'eclipse', name:'Eclipse', firstElement:'light', secondElement:'dark', bonusDamage:8, description:'Play Light, then Dark immediately after it in the same turn.' },
  { id:'void-circuit', name:'Void Circuit', firstElement:'dark', secondElement:'lightning', bonusDamage:7, description:'Play Dark, then Lightning immediately after it in the same turn.' },
  { id:'aurora-shatter', name:'Aurora Shatter', firstElement:'noel', secondElement:'earth', bonusDamage:7, description:'Play Noel, then Earth immediately after it in the same turn.' },
] as const;
export function findCombo(first: ElementType | undefined, second: ElementType): ComboRecipe | undefined {
  if (!first) return undefined;
  return COMBO_RECIPES.find(recipe => recipe.firstElement===first && recipe.secondElement===second);
}
