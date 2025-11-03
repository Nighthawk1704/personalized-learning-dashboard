// src/hooks/useTopics.ts
import { useEffect, useRef, useState } from 'react';
import type { Topic } from '../types/topic';
import { fetchTopics } from '../services/topicsApi';

export function useTopics() {
  const [data, setData] = useState<Topic[] | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const abortRef = useRef<AbortController | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);

    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    try {
      let attempt = 0;
      let lastErr: unknown = null;

      while (attempt < 3) {
        try {
          const topics = await fetchTopics(ac.signal);
          setData(topics);
          lastErr = null;
          break;
        } catch (e: unknown) {
          lastErr = e;
          attempt++;
          await new Promise((r) => setTimeout(r, 300 * attempt));
        }
      }

      if (lastErr) {
        // Normalize unknown into Error
        const err = lastErr instanceof Error ? lastErr : new Error('Unknown error');
        throw err;
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    return () => abortRef.current?.abort();
  }, []);

  return { data, error, loading, refetch: load };
}
