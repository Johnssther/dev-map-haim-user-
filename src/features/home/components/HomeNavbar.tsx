'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { paths } from '@/routes';
import type { CurrentUser } from '../types';

const DEFAULT_USER: CurrentUser = {
  name: 'John Doe',
  avatarUrl: null,
  email: 'john.doe@example.com',
};

type HomeNavbarProps = {
  user?: CurrentUser | null;
};

/** Navbar del home - Mobile First: título + foto con menú (Perfil, Cerrar sesión) */
export function HomeNavbar({ user: userProp }: HomeNavbarProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const user = userProp ?? DEFAULT_USER;
  const displayName = user.name || 'Usuario';

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [open]);

  function handleLogout() {
    setOpen(false);
    router.push(paths.login);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href={paths.home}
          className="text-lg font-semibold text-black dark:text-zinc-50 sm:text-xl"
        >
          Dashboard
        </Link>

        <div className="relative flex items-center gap-2 sm:gap-3" ref={menuRef}>
          <span className="text-right text-sm font-medium text-zinc-700 dark:text-zinc-300 sm:text-base">
            {displayName}
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex shrink-0 items-center justify-center rounded-full ring-2 ring-zinc-200 transition-opacity hover:opacity-90 dark:ring-zinc-600"
            aria-label="Menú de usuario"
            aria-expanded={open}
          >
            {user.avatarUrl ? (
              <Image
                src={user.avatarUrl}
                alt={displayName}
                width={40}
                height={40}
                className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
              />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-500 text-sm font-semibold text-white sm:h-10 sm:w-10 sm:text-base">
                {displayName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
            )}
          </button>

          {open && (
            <div className="absolute right-4 top-full z-30 mt-2 w-48 rounded-lg border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 sm:right-6">
              <Link
                href={paths.profile}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Perfil
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full px-4 py-2.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
