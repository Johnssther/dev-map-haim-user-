'use client';

import { useMyDevices } from '../hooks/useMyDevices';
import { DeviceCard } from './DeviceCard';
import { LocationCard } from './LocationCard';
import { VehicleCard } from './VehicleCard';

type MyDevicesSectionProps = {
  mapPath: string;
};

/** Sección Mis dispositivos: tarjetas mobile first con diseño verde (como mapa) */
export function MyDevicesSection({ mapPath }: MyDevicesSectionProps) {
  const { devices, locations, vehicles, loading } = useMyDevices();

  if (loading) {
    return (
      <section>
        <h3 className="mb-4 text-lg font-semibold text-black dark:text-zinc-50 sm:text-xl">
          Mis dispositivos
        </h3>
        <div className="rounded-lg bg-white p-6 shadow-lg">
          <p className="text-sm text-zinc-500">Cargando...</p>
        </div>
      </section>
    );
  }

  const hasAny =
    locations.length > 0 || vehicles.length > 0 || devices.length > 0;

  if (!hasAny) {
    return (
      <section>
        <h3 className="mb-4 text-lg font-semibold text-black dark:text-zinc-50 sm:text-xl">
          Mis dispositivos
        </h3>
        <div className="rounded-lg bg-white p-6 shadow-lg">
          <p className="text-sm text-zinc-500">No hay dispositivos ni ubicaciones aún.</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h3 className="mb-4 text-lg font-semibold text-black dark:text-zinc-50 sm:text-xl">
        Mis dispositivos
      </h3>

      {/* Grid mobile first: 1 col móvil, 2 cols sm, 3 cols md+ */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">

        {/* Tarjetas de dispositivos GPS */}
        {devices.map((d) => (
          <DeviceCard key={d.id} device={d} mapPath={mapPath} />
        ))}
      </div>
    </section>
  );
}
