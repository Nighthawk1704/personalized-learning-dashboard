import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { LS } from '../constants/storage';
type FavMap = Record<string, true>;

export function useFavorites() {
  const [map, setMap] = useLocalStorage<FavMap>(LS.favorites, {});
  const isFavorite = useCallback((id: string) => !!map[id], [map]);
  const add = useCallback((id: string) => setMap(prev => ({ ...prev, [id]: true })), [setMap]);
  const remove = useCallback((id: string) => setMap(prev => { const n = { ...prev }; delete n[id]; return n; }), [setMap]);
  const toggle = useCallback((id: string) => setMap(prev => (prev[id] ? (delete prev[id], { ...prev }) : { ...prev, [id]: true })), [setMap]);
  const all = useMemo(() => Object.keys(map), [map]);
  return { isFavorite, add, remove, toggle, all };
}
