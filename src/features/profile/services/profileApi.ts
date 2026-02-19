import type { ProfileUser } from '../types';

export async function getProfile(): Promise<ProfileUser> {
  return {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatarUrl: null,
    phone: '+52 55 1234 5678',
    joinedAt: 'Enero 2025',
    rating: 5,
  };
}
