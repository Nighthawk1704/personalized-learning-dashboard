import { cn } from '../../utils/cn';
export function Card({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...rest} className={cn('rounded-2xl bg-white dark:bg-slate-900 shadow-card border border-slate-100 dark:border-slate-800', className)} />
}
