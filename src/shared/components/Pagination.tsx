'use client';

import { cn } from '../utils';

export type PaginationProps = {
  /** Página actual (1-based). */
  currentPage: number;
  /** Total de páginas. */
  totalPages: number;
  /** Callback al cambiar de página. Recibe el número de página (1-based). */
  onPageChange: (page: number) => void;
  /** Cantidad máxima de números de página visibles alrededor de la actual (ej. 2 => ... 3 4 [5] 6 7 ...). */
  siblingCount?: number;
  /** Clases adicionales para el contenedor. */
  className?: string;
};

/**
 * Paginación reutilizable. Muestra anterior, números y siguiente.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 2,
  className,
}: PaginationProps) {
  if (totalPages <= 0) return null;

  const prevDisabled = currentPage <= 1;
  const nextDisabled = currentPage >= totalPages;

  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from({ length }, (_, i) => start + i);
  };

  const start = Math.max(1, currentPage - siblingCount);
  const end = Math.min(totalPages, currentPage + siblingCount);
  const pages = range(start, end);

  return (
    <nav
      className={cn('flex flex-wrap items-center justify-center gap-1', className)}
      aria-label="Paginación"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={prevDisabled}
        aria-label="Página anterior"
        className={cn(
          'rounded px-3 py-1.5 text-sm font-medium transition-colors',
          prevDisabled
            ? 'cursor-not-allowed text-zinc-400 dark:text-zinc-500'
            : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
        )}
      >
        Anterior
      </button>
      <ul className="flex items-center gap-1">
        {start > 1 && (
          <>
            <li>
              <button
                type="button"
                onClick={() => onPageChange(1)}
                className="rounded px-2.5 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                1
              </button>
            </li>
            {start > 2 && <li className="px-1 text-zinc-400">…</li>}
          </>
        )}
        {pages.map((page) => (
          <li key={page}>
            <button
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={cn(
                'min-w-[2.25rem] rounded px-2.5 py-1.5 text-sm font-medium transition-colors',
                page === currentPage
                  ? 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
              )}
            >
              {page}
            </button>
          </li>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && <li className="px-1 text-zinc-400">…</li>}
            <li>
              <button
                type="button"
                onClick={() => onPageChange(totalPages)}
                className="rounded px-2.5 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                {totalPages}
              </button>
            </li>
          </>
        )}
      </ul>
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={nextDisabled}
        aria-label="Página siguiente"
        className={cn(
          'rounded px-3 py-1.5 text-sm font-medium transition-colors',
          nextDisabled
            ? 'cursor-not-allowed text-zinc-400 dark:text-zinc-500'
            : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
        )}
      >
        Siguiente
      </button>
    </nav>
  );
}
