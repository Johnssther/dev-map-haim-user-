import { ProfileView } from '@/features/profile';
import Link from 'next/link';
import { paths } from '@/routes';

/** Página de perfil: solo orquesta. Importa desde @/features/profile. */
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href={paths.home}
            className="text-lg font-semibold text-black dark:text-zinc-50"
          >
            ← Volver
          </Link>
          <h1 className="text-lg font-semibold text-black dark:text-zinc-50">
            Mi perfil
          </h1>
          <div className="w-16" />
        </div>
      </header>
      <main>
        <ProfileView />
      </main>
    </div>
  );
}
