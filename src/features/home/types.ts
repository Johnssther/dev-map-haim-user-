/** Tipos públicos del dominio home: dispositivos, ubicaciones, vehículos. */

export type DeviceStatus = 'conectado' | 'desconectado';

export type CurrentUser = {
  name: string;
  avatarUrl?: string | null;
  email?: string;
};

export type Device = {
  id: string;
  name: string;
  battery: number;
  status: DeviceStatus;
  signal: number;
  lastLocation?: string;
};

export type Location = {
  id: string;
  name: string;
  address: string;
  lat?: number;
  lng?: number;
  deviceId?: string;
}

export type Vehicle = {
  id: string;
  name: string;
  plate?: string;
  deviceId?: string;
  lastLocation?: string;
  status: DeviceStatus;
}
