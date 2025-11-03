import { useMemo, useState } from 'react';
import { useTopics } from '../hooks/useTopics';
import { TopicCard } from '../components/features/topics/TopicCard';
import { SearchBar } from '../components/ui/SearchBar';
import { FilterBar } from '../components/ui/FilterBar';
import type { Topic } from '../types/topic';

export default function HomePage() {
  const { data, loading, error } = useTopics();      // ✅ your hook shape
  const topics: Topic[] = data ?? [];

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(topics.map((t) => t.category))).sort(),
    [topics]
  );
  const difficulties = useMemo(
    () => Array.from(new Set(topics.map((t) => t.difficulty))).sort(),
    [topics]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t: Topic) => {
      const matchesQuery = q ? t.title.toLowerCase().includes(q) : true;
      const matchesCategory = category ? t.category === category : true;
      const matchesDifficulty = difficulty ? t.difficulty === difficulty : true;
      return matchesQuery && matchesCategory && matchesDifficulty;
    });
  }, [topics, query, category, difficulty]);

  return (
    <main id="main" className="container py-8">
      <h1 className="text-2xl font-bold mb-4">Explore Topics</h1>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <SearchBar value={query} onChange={setQuery} placeholder="Search topics..." />
        <FilterBar
          category={category}
          setCategory={setCategory}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          categories={categories}
          difficulties={difficulties}
        />
      </div>

      {loading && <div>Loading…</div>}
      {error && <div className="text-rose-500">Failed to load topics.</div>}

      {!loading && !error && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[1fr]">
          {filtered.map((t: Topic) => (
            <div key={t.id} className="h-full">
              <TopicCard topic={t} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
