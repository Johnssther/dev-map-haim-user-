'use client';

import { cn } from '../utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full rounded border border-zinc-300 bg-transparent px-3 py-2 text-foreground placeholder:text-zinc-500 focus:border-zinc-500 focus:outline-none dark:border-zinc-600',
        className
      )}
      {...props}
    />
  );
}
