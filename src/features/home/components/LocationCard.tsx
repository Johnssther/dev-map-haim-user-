'use client';

import Link from 'next/link';
import type { Location } from '../types';

type LocationCardProps = {
  location: Location;
  mapPath: string;
};

/** Tarjeta de ubicación - Mobile First, diseño verde como mapa */
export function LocationCard({ location, mapPath }: LocationCardProps) {
  const { name, address } = location;

  return (
    <div className="rounded-lg bg-white p-4 shadow-lg">
      <div className="space-y-3">
        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Ubicación
          </p>
          <p className="text-sm font-semibold text-black sm:text-base">{name}</p>
        </div>

        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Dirección
          </p>
          <p className="text-xs text-black sm:text-sm">{address}</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-green-500 sm:h-2 sm:w-2" />
          <span className="text-sm font-medium text-green-600 sm:text-xs">
            Guardada
          </span>
        </div>

        <Link
          href={mapPath}
          className="mt-3 flex w-full items-center justify-center rounded-lg bg-green-500 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-green-600 sm:py-2.5 sm:text-sm"
        >
          Ver en mapa
        </Link>
      </div>
    </div>
  );
}
