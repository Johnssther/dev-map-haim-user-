/** Servicio de API para el home: dispositivos desde la base de datos. */

import type { Device, Location, Vehicle } from '../types';

type ApiDevice = {
  id: string;
  name: string;
  imei: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  lastLocation: string | null;
  lastLocationAt: string | null;
};

/**
 * Obtiene todos los dispositivos desde la API (base de datos).
 * Los campos battery, status y signal no están en la BD; se muestran por defecto.
 */
export async function getMyDevices(): Promise<Device[]> {
  const res = await fetch('/api/devices', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Error al cargar dispositivos');
  }
  const data: ApiDevice[] = await res.json();
  return data.map((d) => ({
    id: d.id,
    name: d.name,
    battery: 0,
    status: 'desconectado' as const,
    signal: 0,
    lastLocation: d.lastLocation ?? undefined,
  }));
}

export async function getMyLocations(): Promise<Location[]> {
  return [];
}

export async function getMyVehicles(): Promise<Vehicle[]> {
  return [];
}
