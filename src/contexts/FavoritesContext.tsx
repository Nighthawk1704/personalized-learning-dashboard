/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react';
import { useFavorites } from '../hooks/useFavorites';

const Ctx = createContext<ReturnType<typeof useFavorites> | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const value = useFavorites();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFavCtx() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useFavCtx must be used within FavoritesProvider');
  return v;
}
