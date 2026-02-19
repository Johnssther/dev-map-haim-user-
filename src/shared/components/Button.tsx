'use client';

import { cn } from '../utils';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({
  className,
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        'rounded-full px-5 py-2 text-base font-medium transition-colors',
        variant === 'primary' &&
          'bg-foreground text-background hover:opacity-90',
        variant === 'secondary' &&
          'border border-black/[.08] hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]',
        variant === 'ghost' && 'hover:bg-black/[.04] dark:hover:bg-white/[.06]',
        className
      )}
      {...props}
    />
  );
}
