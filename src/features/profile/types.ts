/** Tipos públicos del dominio profile. */

export type ProfileUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
  phone?: string;
  joinedAt?: string;
  rating: number; // 0-5 para estrellas
};
