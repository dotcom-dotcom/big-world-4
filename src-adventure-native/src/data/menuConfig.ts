import type { MenuItemConfig } from '../types/navigation.ts';
export const MAIN_MENU_ITEMS: readonly MenuItemConfig[] = [
  { id: 'adventure', label: 'Adventure', subtitle: 'Explore branching paths, meet travellers and fight monsters', badge: 'Start Here' },
  { id: 'collection', label: 'Collection', subtitle: 'Browse discovered cards and learn what each one does' },
  { id: 'deck-builder', label: 'Deck Builder', subtitle: 'Build a deck from cards you actually own' },
  { id: 'shop', label: 'The Gilded Exchange', subtitle: 'Spend earned coins on supplies and recruitment', badge: 'Shop' },
  { id: 'arena', label: 'Arena', subtitle: 'Create a room and team up with a friend', badge: 'Rooms' },
  { id: 'settings', label: 'Settings', subtitle: 'Adjust language, sound and visual comfort' },
];
