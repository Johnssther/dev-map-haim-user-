'use client';

type StarRatingProps = {
  value: number; // 0-5
  max?: number;
};

/** 5 estrellas - Mobile First */
export function StarRating({ value, max = 5 }: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i < value);

  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} de ${max} estrellas`}>
      {stars.map((filled, i) => (
        <span
          key={i}
          className={`text-lg sm:text-xl ${
            filled ? 'text-amber-400' : 'text-zinc-300 dark:text-zinc-600'
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}
