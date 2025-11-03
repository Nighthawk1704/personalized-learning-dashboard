import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTopics } from '../hooks/useTopics';
import { useProgCtx } from '../contexts/ProgressContext';
import { ProgressBar } from '../components/ui/ProgressBar';
import type { Topic } from '../types/topic';
import confetti from 'canvas-confetti';

export default function TopicDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error } = useTopics();
  const topics: Topic[] = data ?? [];

  // Find once, explicitly returns Topic | null
  const topic = useMemo<Topic | null>(() => {
    if (!id) return null;
    const found = topics.find((t) => t.id === id);
    return found ?? null;
  }, [topics, id]);

  const { get, complete, reset } = useProgCtx();

  if (loading) return <main className="container py-8">Loading…</main>;
  if (error) return <main className="container py-8 text-rose-500">Failed to load.</main>;
  if (!topic) return <main className="container py-8">Topic not found.</main>;

  // ✅ From here topic is definitely non-null.
  // Destructure into local consts to keep TS narrowed for all usages below.
  const { id: topicId, title, category, difficulty, description } = topic;

  const value = get(topicId);

  function handleComplete() {
    complete(topicId);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
      });
    } catch {
      // ignore if canvas not available
    }
  }

  return (
    <main id="main" className="container py-10">
      <div className="mx-auto w-full max-w-3xl md:max-w-4xl px-2 sm:px-4">
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-sm opacity-80 mb-6">
          {category} • {difficulty}
        </p>

        <p className="mb-6 leading-relaxed">{description}</p>

        <div className="mb-4 flex items-center gap-3">
          <ProgressBar value={value} />
          <span className="text-sm tabular-nums">{value}%</span>
        </div>

        <div className="flex gap-3 mb-10">
          <button
            onClick={handleComplete}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 shadow"
          >
            Mark as Completed
          </button>

          {value > 0 && value < 100 && (
            <button
              onClick={() => reset(topicId)}
              className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
