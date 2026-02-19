'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { paths } from '@/routes';
import type { Device } from '../types';

type DeviceCardProps = {
  device: Device;
  mapPath: string;
};

/** Tarjeta de dispositivo GPS - Mobile First, diseño verde como mapa */
export function DeviceCard({ device, mapPath }: DeviceCardProps) {
  const { name, battery, status, signal } = device;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [menuOpen]);

  return (
    <div className="rounded-lg bg-white p-4 shadow-lg">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium text-zinc-500 sm:text-xs">
              Nombre dispositivo
            </p>
            <p className="text-sm font-semibold text-black sm:text-base">{name}</p>
          </div>
          <div className="relative flex-shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((o) => !o);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-300"
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <circle cx="12" cy="6" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="12" cy="18" r="1.5" />
              </svg>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-full z-20 mt-1 min-w-[160px] rounded-lg border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
                <Link
                  href={paths.deviceInformation(device.id)}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-700"
                >
                  Información
                </Link>
              </div>
            )}
          </div>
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
                status === 'conectado' ? 'text-green-600' : 'text-zinc-600'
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

        <Link
          href={`${mapPath}/${device.id}`}
          className="mt-3 flex w-full items-center justify-center rounded-lg bg-green-500 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-green-600 sm:py-2.5 sm:text-sm"
        >
          Ver en mapa
        </Link>
      </div>
    </div>
  );
}
