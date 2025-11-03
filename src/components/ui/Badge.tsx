import { cn } from '../../utils/cn';
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800', className)}>{children}</span>
}
