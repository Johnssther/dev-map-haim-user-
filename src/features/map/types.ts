/** Tipos públicos del dominio map / dispositivo. */

export type DeviceStatus = 'conectado' | 'desconectado';

export type DeviceInfo = {
  name: string;
  battery: number;
  status: DeviceStatus;
  signal: number; // 0-5
};
