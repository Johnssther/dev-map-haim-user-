'use client';

import { useUsers } from '../hooks/useUsers';
import type { UserListItem } from '../types';

type UserListProps = {
  emptyMessage?: string;
};

export function UserList({
  emptyMessage = 'No hay usuarios',
}: UserListProps) {
  const { users, loading } = useUsers();
  if (loading) return <p className="text-zinc-500">Cargando...</p>;
  if (users.length === 0) return <p className="text-zinc-500">{emptyMessage}</p>;

  return (
    <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {users.map((u: UserListItem) => (
        <li key={u.id} className="py-2">
          <span className="font-medium">{u.name}</span>
          <span className="text-zinc-500"> — {u.email}</span>
        </li>
      ))}
    </ul>
  );
}
