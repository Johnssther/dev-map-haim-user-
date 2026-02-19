/** Rutas de la aplicación. Centralizar aquí para evitar strings mágicos. */

export const paths = {
  root: '/',
  home: '/home',
  map: '/map',
  mapDevice: (deviceId: string) => `/map/${deviceId}`,
  deviceInformation: (deviceId: string) => `/device/information/${deviceId}`,
  profile: '/profile',
  login: '/login',
  register: '/register',
  users: '/users',
} as const;

export type PathKey = keyof typeof paths;
