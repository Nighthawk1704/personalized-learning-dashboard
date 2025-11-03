import type { Topic } from '../../../types/topic';
import { TopicCard } from './TopicCard';

export function RelatedTopics({ current, all }: { current: Topic; all: Topic[] }) {
  const pool = all.filter(t => t.id !== current.id);
  const sameCat = pool.filter(t => t.category === current.category);
  const byTags = (pool.length && current.tags?.length)
    ? pool.filter(t => t.tags?.some(tag => current.tags!.includes(tag)))
    : [];

  const combined = [...new Set([...sameCat, ...byTags])].slice(0, 3);

  if (!combined.length) return null;

  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold mb-3">Related topics</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {combined.map(t => <TopicCard key={t.id} topic={t} />)}
      </div>
    </section>
  );
}
