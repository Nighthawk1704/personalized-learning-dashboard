// src/components/layout/Header.tsx
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { ProgressBar } from '../ui/ProgressBar';
import { useTopics } from '../../hooks/useTopics';
import { useProgCtx } from '../../contexts/ProgressContext';
import { Moon, Sun } from 'lucide-react';

export function Header() {
  const { theme, toggle } = useTheme();
  const { data } = useTopics();
  const prog = useProgCtx();
  const global = data ? prog.global(data) : 0;

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-slate-950/70 border-b border-slate-100 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
        <Link to="/" className="text-lg font-semibold">📚 LearnDash</Link>

        <nav className="ml-auto flex items-center gap-4">
          <NavLink
            to="/"
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? 'text-brand-700 font-medium' : 'opacity-80 hover:opacity-100'
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }: { isActive: boolean }) =>
              isActive ? 'text-brand-700 font-medium' : 'opacity-80 hover:opacity-100'
            }
          >
            Favorites
          </NavLink>

          <button
            aria-label="Toggle dark mode"
            onClick={toggle}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs opacity-70">Global Progress</span>
          <div className="flex-1">
            <ProgressBar value={global} />
          </div>
          <span className="text-xs tabular-nums w-10 text-right">{global}%</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
