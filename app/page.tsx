import { Button } from '@/shared/components';
import { LoginForm } from '@/features/auth';
import { UserList } from '@/features/users';

/** Página principal: solo orquesta; sin lógica pesada. Importa desde @/features y @/shared. */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl space-y-10 px-6 py-16">
        <section>
          <h1 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
            Auth
          </h1>
          <LoginForm />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
            Usuarios
          </h2>
          <UserList />
        </section>
        <section className="flex gap-4">
          <Button variant="primary">Primario</Button>
          <Button variant="secondary">Secundario</Button>
        </section>
      </main>
    </div>
  );
}
