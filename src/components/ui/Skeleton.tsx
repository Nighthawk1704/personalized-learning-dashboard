export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton bg-slate-200/60 dark:bg-slate-700/60 ${className}`} aria-hidden="true" />
}
