import { Link } from 'react-router-dom';
import { useFavCtx } from '../contexts/FavoritesContext';
import { useTopics } from '../hooks/useTopics';
import { TopicCard } from '../components/features/topics/TopicCard';
import { useToast } from '../contexts/ToastContext';
import type { Topic } from '../types/topic';

export default function FavoritesPage() {
  const { data } = useTopics();
  const { all: favIds, remove, add, isFavorite } = useFavCtx();
  const { show } = useToast();

  const favTopics = data?.filter(t => isFavorite(t.id)) ?? [];

  function exportFavoritesAsJSON(topics: Topic[], favoriteIds: string[]) {
    const favs = topics.filter(t => favoriteIds.includes(t.id));
    const blob = new Blob([JSON.stringify(favs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'favorites.json'; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main id="main" className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Favorites</h1>
        {favTopics.length > 0 && data && (
          <button
            className="px-4 py-2 rounded-xl bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 dark:hover:bg-white/15"
            onClick={() => exportFavoritesAsJSON(data, favIds)}
          >
            Export favorites
          </button>
        )}
      </div>

      {!favTopics.length ? (
        <div className="mt-16 text-center">
          <div className="mx-auto w-24 h-24 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <span className="text-3xl">✨</span>
          </div>
          <h2 className="mt-4 text-lg font-semibold">No favorites yet</h2>
          <p className="mt-1 text-sm opacity-70">Add topics you love and they’ll appear here.</p>
          <Link to="/" className="inline-block mt-4">
            <span className="px-4 py-2 rounded-xl bg-brand-700 text-white hover:bg-brand-600 shadow">Browse topics</span>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favTopics.map(t => (
            <div key={t.id}>
              <TopicCard topic={t} />
              <div className="text-right mt-1">
                <button
                  className="text-sm text-rose-500 hover:underline"
                  onClick={() => {
                    remove(t.id);
                    show({
                      message: `Removed “${t.title}”`,
                      actionLabel: 'Undo',
                      onAction: () => add(t.id),
                    });
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
