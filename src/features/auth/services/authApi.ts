/** Servicio de API para autenticación. */

import type { AuthUser } from '../types';

export async function login(
  _email: string,
  _password: string
): Promise<AuthUser | null> {
  // TODO: implementar llamada real
  return null;
}

export async function logout(): Promise<void> {
  // TODO: implementar
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  // TODO: implementar
  return null;
}
