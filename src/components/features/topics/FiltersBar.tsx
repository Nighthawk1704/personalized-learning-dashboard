// src/components/features/topics/FiltersBar.tsx
import { useMemo } from 'react';
import { useQueryParams } from '../../../hooks/useQueryParams';

export function FiltersBar({ categories, difficulties }: { categories: string[]; difficulties: string[] }) {
  const { params, setParam } = useQueryParams();
  const q = params.get('q') ?? '';
  const cat = params.get('cat') ?? 'All';
  const diff = params.get('diff') ?? 'All';
  const sort = params.get('sort') ?? 'pop';

  const chips = useMemo(() => [
    cat!=='All' && { k:'cat', label:`${cat}` },
    diff!=='All' && { k:'diff', label:`${diff}` },
    q && { k:'q', label:`“${q}”` },
  ].filter(Boolean) as {k:string,label:string}[], [q,cat,diff]);

  const fieldBase =
    'rounded-xl border px-3 py-2 ' +
    'bg-white text-slate-900 placeholder-slate-400 ' +
    'dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 ' +
    'border-slate-200 dark:border-slate-700';

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="search"
          placeholder="Search topics…"
          className={`w-full sm:w-80 ${fieldBase}`}
          value={q}
          onChange={(e)=> setParam('q', e.target.value)}
          aria-label="Search topics"
        />

        <select
          aria-label="Filter by category"
          className={fieldBase}
          value={cat}
          onChange={(e)=> setParam('cat', e.target.value)}
        >
          <option>All</option>
          {categories.map(c=> <option key={c}>{c}</option>)}
        </select>

        <select
          aria-label="Filter by difficulty"
          className={fieldBase}
          value={diff}
          onChange={(e)=> setParam('diff', e.target.value)}
        >
          <option>All</option>
          {difficulties.map(d=> <option key={d}>{d}</option>)}
        </select>

        <select
          aria-label="Sort"
          className={fieldBase}
          value={sort}
          onChange={(e)=> setParam('sort', e.target.value)}
        >
          <option value="pop">Popularity</option>
          <option value="az">A → Z</option>
          <option value="diff">Difficulty</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {chips.map(c=> (
          <button
            key={c.k}
            onClick={()=> setParam(c.k, null)}
            className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            {c.label} ✕
          </button>
        ))}
      </div>
    </div>
  );
}
