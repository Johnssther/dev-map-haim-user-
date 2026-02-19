import { MyDevicesSection, HomeNavbar } from '@/features/home';
import { paths } from '@/routes';

/** Dashboard: solo orquesta. Importa desde @/features y @/shared. */
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <HomeNavbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-lg font-semibold text-black dark:text-zinc-50 sm:text-xl">
            Bienvenido, John Doe
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Panel de control principal
          </p>
        </div>
        <div className="mb-8">
          <MyDevicesSection mapPath={paths.map} />
        </div>
      </main>
    </div>
  );
}
