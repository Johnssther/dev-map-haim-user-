/** Servicio de API para usuarios. */

import type { User, UserListItem } from '../types';

export async function getUsers(): Promise<UserListItem[]> {
  // TODO: implementar llamada real
  return [];
}

export async function getUserById(id: string): Promise<User | null> {
  // TODO: implementar
  return null;
}
