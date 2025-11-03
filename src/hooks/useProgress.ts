// src/hooks/useProgress.ts
import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { LS } from '../constants/storage';
import type { Topic } from '../types/topic';

type ProgMap = Record<string, number>; // 0..100

export function useProgress() {
  const [prog, setProg] = useLocalStorage<ProgMap>(LS.progress, {});

  const get = useCallback((id: string) => prog[id] ?? 0, [prog]);

  const set = useCallback(
    (id: string, pct: number) =>
      setProg((p) => ({
        ...p,
        [id]: Math.max(0, Math.min(100, Math.round(pct))),
      })),
    [setProg]
  );

  const complete = useCallback((id: string) => set(id, 100), [set]);
  const reset = useCallback((id: string) => set(id, 0), [set]);

  const stats = useCallback((topics: Topic[]) => {
    const total = topics.length;
    let completed = 0,
      inProgress = 0;
    for (const t of topics) {
      const v = prog[t.id] ?? 0;
      if (v >= 100) completed++;
      else if (v > 0) inProgress++;
    }
    return { total, completed, inProgress };
  }, [prog]);

  const global = useCallback((topics: Topic[]) => {
    if (!topics.length) return 0;
    const sum = topics.reduce((acc, t) => acc + (prog[t.id] ?? 0), 0);
    return Math.round(sum / topics.length);
  }, [prog]);

  return { get, set, complete, reset, stats, global };
}
