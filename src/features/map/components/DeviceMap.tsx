'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export type LocationPoint = {
  id: string;
  latitude: number;
  longitude: number;
  createdAt?: string;
};

type DeviceMapProps = {
  locations: LocationPoint[];
  className?: string;
};

/** Icono de dispositivo para el marcador (SVG) */
const DEVICE_ICON_URL = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2322c55e" stroke="%2315991a" stroke-width="1.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><circle cx="12" cy="18" r="1.5" fill="%2315991a"/><path d="M12 6v2M9 6v2M15 6v2" stroke="%2315991a" stroke-width="1"/></svg>'
)}`;

function createDeviceIcon() {
  return L.divIcon({
    html: `<img src="${DEVICE_ICON_URL}" width="36" height="36" alt="Dispositivo" style="object-fit:contain" />`,
    className: 'device-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 36],
  });
}

/** Mapa Leaflet con polyline de ubicaciones y marcador de dispositivo en la última posición. */
export function DeviceMap({ locations, className = '' }: DeviceMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<{ polyline?: L.Polyline; marker?: L.Marker }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!mapRef.current) {
      const center: L.LatLngTuple =
        locations.length > 0
          ? [locations[0].latitude, locations[0].longitude]
          : [5.044, -74.379];
      const map = L.map(containerRef.current, {
        center,
        zoom: 15,
        zoomControl: true,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
      }).addTo(map);
      L.control.zoom({ position: 'topright' }).addTo(map);
      mapRef.current = map;
    }

    const map = mapRef.current;

    // Quitar capas anteriores
    if (layersRef.current.polyline) map.removeLayer(layersRef.current.polyline);
    if (layersRef.current.marker) map.removeLayer(layersRef.current.marker);
    layersRef.current = {};

    if (locations.length === 0) return;

    // Orden cronológico para la ruta (API devuelve DESC)
    const sorted = [...locations].reverse();
    const latLngs: L.LatLngTuple[] = sorted.map((loc) => [loc.latitude, loc.longitude]);

    const polyline = L.polyline(latLngs, {
      color: '#22c55e',
      weight: 4,
      opacity: 0.9,
    }).addTo(map);
    layersRef.current.polyline = polyline;

    map.fitBounds(polyline.getBounds(), { padding: [50, 50] });

    // Marcador con icono de dispositivo en la última ubicación (más reciente)
    const last = locations[0];
    const marker = L.marker([last.latitude, last.longitude], {
      icon: createDeviceIcon(),
    }).addTo(map);
    layersRef.current.marker = marker;
  }, [locations]);

  if (locations.length === 0) return null;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ height: '100%', minHeight: 300 }}
    />
  );
}
