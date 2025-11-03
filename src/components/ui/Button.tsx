import { cn } from '../../utils/cn';
import { forwardRef } from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger';
  loading?: boolean;
};
export const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant='primary', loading, children, ...rest }, ref) => (
  <button ref={ref} {...rest}
    className={cn(
      'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition active:scale-95 focus:outline-none',
      variant==='primary' && 'bg-brand-700 text-white hover:bg-brand-600 shadow',
      variant==='ghost' && 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800',
      variant==='danger' && 'bg-red-600 text-white hover:bg-red-500',
      loading && 'opacity-70 pointer-events-none',
      className
    )}
    aria-busy={loading || undefined}
  >{children}</button>
));
