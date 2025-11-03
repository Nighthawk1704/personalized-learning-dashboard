import { memo } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import type { Topic, Difficulty } from '../../../types/topic';
import { Link } from 'react-router-dom';
import { useFavCtx } from '../../../contexts/FavoritesContext';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORY_STYLE, CATEGORY_FALLBACK } from '../../../constants/categoryStyle';

const DIFF_COLORS: Record<Difficulty, string> = {
  Beginner: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
  Intermediate: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  Advanced: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
};

function IconTile({ category }: { category: string }) {
  const style = CATEGORY_STYLE[category] ?? CATEGORY_FALLBACK;
  const Icon: React.ElementType = style.icon;

  return (
    <div
      className={[
        'w-16 h-16 rounded-xl shrink-0 grid place-items-center',
        'bg-gradient-to-br', style.bg,
        'ring-1', style.ring,
        'dark:from-white/5 dark:to-white/0',
      ].join(' ')}
      aria-hidden="true"
    >
      <Icon className={`size-6 ${style.fg}`} />
    </div>
  );
}

export const TopicCard = memo(function TopicCard({ topic }: { topic: Topic }) {
  const { isFavorite, toggle } = useFavCtx();
  const fav = isFavorite(topic.id);
  const diffColor = DIFF_COLORS[topic.difficulty];

  return (
    <motion.div className="h-full" whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
      <Card className="h-full flex flex-col justify-between shadow-card">
        <div className="flex gap-3 p-4">
          <IconTile category={topic.category} />

          <div className="flex-1 min-w-0 flex flex-col">
            <Link to={`/topic/${topic.id}`} className="block focus:outline-none">
              <h3 className="text-base font-semibold leading-snug line-clamp-2">
                {topic.title}
              </h3>
            </Link>

            <div className="flex-1" />

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge>{topic.category}</Badge>
              <Badge className={diffColor}>{topic.difficulty}</Badge>
              <Badge>⏱ {topic.estimatedMinutes}m</Badge>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
            className={`p-2 rounded-lg self-start hover:bg-slate-100 dark:hover:bg-slate-800 ${fav ? 'text-rose-500' : ''}`}
            aria-pressed={fav}
            onClick={() => toggle(topic.id)}
            title={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
}, (a, b) => a.topic.id === b.topic.id);
