'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { paths } from '@/routes';
import { useMapFullscreen } from '../hooks/useMapFullscreen';
import { DeviceInfoCard } from './DeviceInfoCard';
import type { LocationPoint } from './DeviceMap';

const DeviceMap = dynamic(
  () => import('./DeviceMap').then((m) => m.DeviceMap),
  { ssr: false }
);

const DEFAULT_CENTER = '19.432608,-99.133209';
const DEFAULT_EMBED_SRC = `https://www.google.com/maps?q=${DEFAULT_CENTER}&output=embed`;

function buildEmbedSrc(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}&output=embed`;
}

/** Flecha para regresar al home - Mobile First, lado derecho */
function BackToHomeButton() {
  return (
    <Link
      href={paths.home}
      className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-transform active:scale-95 sm:right-4 sm:top-4 sm:h-12 sm:w-12"
      aria-label="Regresar al inicio"
    >
      <svg
        className="h-5 w-5 text-black sm:h-6 sm:w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </Link>
  );
}

type MapViewProps = {
  deviceId?: string;
};

/** Vista fullscreen del mapa. Con deviceId y ubicaciones: dibuja polyline y marcador dispositivo. */
export function MapView({ deviceId }: MapViewProps) {
  useMapFullscreen();
  const [locations, setLocations] = useState<LocationPoint[]>([]);
  const [embedSrc, setEmbedSrc] = useState(DEFAULT_EMBED_SRC);
  const [useLeaflet, setUseLeaflet] = useState(false);

  useEffect(() => {
    if (!deviceId) {
      setLocations([]);
      setUseLeaflet(false);
      setEmbedSrc(DEFAULT_EMBED_SRC);
      return;
    }
    setLocations([]);
    setUseLeaflet(false);
    setEmbedSrc(DEFAULT_EMBED_SRC);
    let cancelled = false;
    fetch(`/api/devices/${deviceId}/locations`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: LocationPoint[]) => {
        if (cancelled) return;
        setLocations(data);
        if (data.length > 0) {
          setUseLeaflet(true);
        } else {
          setUseLeaflet(false);
          setEmbedSrc(DEFAULT_EMBED_SRC);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLocations([]);
          setUseLeaflet(false);
          setEmbedSrc(DEFAULT_EMBED_SRC);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [deviceId]);

  const showPolylineMap = useLeaflet && locations.length > 0;

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {showPolylineMap ? (
        <div className="absolute inset-0 z-0">
          <DeviceMap locations={locations} className="h-full w-full" />
        </div>
      ) : (
        <iframe
          key={embedSrc}
          src={embedSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 z-0 h-full w-full"
          title="Mapa de Google Maps"
        />
      )}

      <BackToHomeButton />
      <DeviceInfoCard locations={locations} />
    </div>
  );
}
