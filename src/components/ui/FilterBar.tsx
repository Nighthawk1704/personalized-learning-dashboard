import React from 'react';

type Props = {
  category: string;
  setCategory: (v: string) => void;
  difficulty: string;
  setDifficulty: (v: string) => void;
  categories?: string[];
  difficulties?: string[];
};

export function FilterBar({
  category, setCategory,
  difficulty, setDifficulty,
  categories = [], difficulties = [],
}: Props) {
  const fieldBase =
    'rounded-xl border px-3 py-2 shadow-sm ' +
    'bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 ' +
    'border-slate-200 dark:border-slate-700 ' +
    'focus:ring-2 focus:ring-brand-600 focus:border-brand-600/70';

  return (
    <>
      <select
        aria-label="Filter by category"
        className={fieldBase}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        aria-label="Filter by difficulty"
        className={fieldBase}
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
      >
        <option value="">All</option>
        {difficulties.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
    </>
  );
}
