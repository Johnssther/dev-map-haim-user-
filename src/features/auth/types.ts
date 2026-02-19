/** Tipos públicos del dominio auth. */

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
};

export type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
};
