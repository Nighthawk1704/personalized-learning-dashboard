export function ProgressBar({ value }: { value: number }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-2 bg-brand-600 rounded-full transition-[width] duration-500" style={{ width: `${v}%` }} />
    </div>
  );
}
