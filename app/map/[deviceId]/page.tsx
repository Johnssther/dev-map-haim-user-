import { MapView } from '@/features/map';

type PageProps = {
  params: Promise<{ deviceId: string }>;
};

/** Mapa del dispositivo: solo orquesta. */
export default async function MapDevicePage({ params }: PageProps) {
  const { deviceId } = await params;
  return <MapView deviceId={deviceId} />;
}
