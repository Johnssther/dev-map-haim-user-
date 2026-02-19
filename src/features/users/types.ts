/** Tipos públicos del dominio users. */

export type User = {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
};

export type UserListItem = Pick<User, 'id' | 'email' | 'name'>;
