/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react';
import { useProgress } from '../hooks/useProgress';

const Ctx = createContext<ReturnType<typeof useProgress> | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const value = useProgress();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgCtx() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useProgCtx must be used within ProgressProvider');
  return v;
}
