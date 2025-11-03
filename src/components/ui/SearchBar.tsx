import React from 'react';

type Props = {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChange, placeholder = 'Search…' }: Props) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label="Search topics"
      className={[
        'w-full sm:w-80 rounded-xl border px-3 py-2 shadow-sm',
        'bg-white text-slate-900 placeholder-slate-400',
        'dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500',
        'border-slate-200 dark:border-slate-700',
        'focus:ring-2 focus:ring-brand-600 focus:border-brand-600/70',
      ].join(' ')}
    />
  );
}
