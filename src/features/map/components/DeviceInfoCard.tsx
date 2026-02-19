'use client';

import { useState } from 'react';
import type { DeviceInfo } from '../types';

const DEFAULT_DEVICE: DeviceInfo = {
  name: 'Dispositivo GPS-001',
  battery: 85,
  status: 'conectado',
  signal: 4,
};

export type LocationRow = {
  id: string;
  latitude: number;
  longitude: number;
  createdAt?: string;
};

type DeviceInfoCardProps = {
  device?: Partial<DeviceInfo>;
  locations?: LocationRow[];
};

function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    return d.toLocaleString('es', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

/** Tarjeta de información del dispositivo - Mobile First. Opcional: minitabla de ubicaciones (expandible). */
export function DeviceInfoCard({ device: deviceProp, locations = [] }: DeviceInfoCardProps) {
  const [device] = useState<DeviceInfo>({ ...DEFAULT_DEVICE, ...deviceProp });
  const [expanded, setExpanded] = useState(false);
  const { name, battery, status, signal } = device;

  return (
    <div className="absolute bottom-4 left-4 right-4 z-10 mx-auto w-auto max-w-sm rounded-lg bg-white p-4 shadow-lg sm:left-4 sm:right-auto sm:bottom-4 sm:top-auto sm:w-auto sm:min-w-[240px] sm:max-h-[85vh] sm:flex sm:flex-col sm:overflow-hidden">
      <div className="space-y-3 sm:flex-none">
        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Nombre dispositivo
          </p>
          <p className="text-sm font-semibold text-black sm:text-base">{name}</p>
        </div>

        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Batería
          </p>
          <div className="mt-1.5 flex items-center gap-2 sm:mt-1">
            <div className="h-2.5 flex-1 rounded-full bg-zinc-200 sm:h-2 sm:w-24 sm:flex-none">
              <div
                className="h-full rounded-full bg-green-500 transition-all"
                style={{ width: `${battery}%` }}
              />
            </div>
            <span className="text-xs font-medium text-black sm:text-[10px]">
              {battery}%
            </span>
          </div>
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
                status === 'conectado'
                  ? 'text-green-600'
                  : 'text-zinc-600'
              }`}
            >
              {status === 'conectado' ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
            Señal
          </p>
          <div className="mt-1.5 flex items-center gap-1.5 sm:mt-1 sm:gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 rounded-t transition-colors sm:w-1 ${
                  i < signal ? 'bg-green-500' : 'bg-zinc-300'
                }`}
                style={{ height: `${(i + 1) * 5}px` }}
              />
            ))}
            <span className="ml-2 text-xs font-medium text-black sm:ml-1.5 sm:text-[10px]">
              {signal}/5
            </span>
          </div>
        </div>

        {locations.length > 0 && (
          <div className="border-t border-zinc-200 pt-3 dark:border-zinc-700">
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="flex w-full items-center justify-between gap-2 rounded py-1 text-left text-[10px] font-medium text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 sm:text-xs"
              aria-expanded={expanded}
              aria-controls="locations-table"
            >
              <span>Ubicaciones en el mapa</span>
              <span
                className={`inline-block transition-transform ${expanded ? 'rotate-180' : ''}`}
                aria-hidden
              >
                ▼
              </span>
            </button>
            {expanded && (
              <div
                id="locations-table"
                className="mt-2 max-h-32 overflow-y-auto rounded border border-zinc-100 dark:border-zinc-700 sm:max-h-40"
              >
                <table className="w-full text-[10px] sm:text-xs">
                  <thead className="sticky top-0 bg-zinc-50 dark:bg-zinc-800">
                    <tr className="text-left text-zinc-500">
                      <th className="px-2 py-1 font-medium">#</th>
                      <th className="px-2 py-1 font-medium">Lat</th>
                      <th className="px-2 py-1 font-medium">Long</th>
                      <th className="px-2 py-1 font-medium">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="text-black dark:text-zinc-200">
                    {[...locations].reverse().map((loc, i) => (
                      <tr key={loc.id} className="border-t border-zinc-100 dark:border-zinc-700">
                        <td className="px-2 py-1">{i + 1}</td>
                        <td className="px-2 py-1">{loc.latitude.toFixed(5)}</td>
                        <td className="px-2 py-1">{loc.longitude.toFixed(5)}</td>
                        <td className="px-2 py-1 whitespace-nowrap">{formatDate(loc.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
