'use client';

import Link from 'next/link';
import type { Vehicle } from '../types';

type VehicleCardProps = {
  vehicle: Vehicle;
  mapPath: string;
};

/** Tarjeta de vehículo - Mobile First, diseño verde como mapa */
export function VehicleCard({ vehicle, mapPath }: VehicleCardProps) {
  const { name, plate, status } = vehicle;

  return (
    <div className="rounded-lg bg-white p-4 shadow-lg">
      <div className="space-y-3">
        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Vehículo
          </p>
          <p className="text-sm font-semibold text-black sm:text-base">{name}</p>
        </div>

        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Placa
          </p>
          <p className="text-xs font-medium text-black sm:text-sm">
            {plate ?? 'Sin placa'}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Estado
          </p>
          <div className="mt-1.5 flex items-center gap-2 sm:mt-1">
            <div
              className={`h-2.5 w-2.5 rounded-full sm:h-2 sm:w-2 ${
                status === 'conectado'
                  ? 'bg-green-500 animate-pulse'
                  : 'bg-zinc-400'
              }`}
            />
            <span
              className={`text-sm font-medium sm:text-xs ${
                status === 'conectado' ? 'text-green-600' : 'text-zinc-600'
              }`}
            >
              {status === 'conectado' ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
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
