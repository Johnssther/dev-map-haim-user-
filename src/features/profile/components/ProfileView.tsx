'use client';

import Image from 'next/image';
import { useProfile } from '../hooks/useProfile';
import { StarRating } from './StarRating';

/** Vista de perfil - Mobile First: foto, 5 estrellas, información del usuario */
export function ProfileView() {
  const { profile, loading } = useProfile();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-zinc-500">Cargando perfil...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-zinc-500">No se pudo cargar el perfil.</p>
      </div>
    );
  }

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto w-full max-w-md space-y-6 px-4 py-6 sm:py-8">
      {/* Foto + nombre + estrellas - Mobile First */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          {profile.avatarUrl ? (
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              width={120}
              height={120}
              className="h-24 w-24 rounded-full object-cover ring-4 ring-green-500/20 sm:h-28 sm:w-28"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-500 text-2xl font-semibold text-white ring-4 ring-green-500/20 sm:h-28 sm:w-28 sm:text-3xl">
              {initials}
            </div>
          )}
        </div>
        <h1 className="mt-4 text-xl font-semibold text-black dark:text-zinc-50 sm:text-2xl">
          {profile.name}
        </h1>
        <div className="mt-2">
          <StarRating value={profile.rating} max={5} />
        </div>
      </div>

      {/* Información del usuario */}
      <div className="rounded-lg bg-white p-4 shadow-lg dark:bg-zinc-900 sm:p-5">
        <h2 className="mb-4 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          Información
        </h2>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Correo</dt>
            <dd className="mt-0.5 font-medium text-black dark:text-zinc-50">
              {profile.email}
            </dd>
          </div>
          {profile.phone && (
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Teléfono</dt>
              <dd className="mt-0.5 font-medium text-black dark:text-zinc-50">
                {profile.phone}
              </dd>
            </div>
          )}
          {profile.joinedAt && (
            <div>
              <dt className="text-zinc-500 dark:text-zinc-400">Miembro desde</dt>
              <dd className="mt-0.5 font-medium text-black dark:text-zinc-50">
                {profile.joinedAt}
              </dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
