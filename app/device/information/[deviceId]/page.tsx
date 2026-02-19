'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { paths } from '@/routes';
import { Pagination } from '@/shared/components';

type LocationRecord = {
  id: string;
  device_id: string;
  latitude: number;
  longitude: number;
  created_at: string;
};

type ApiResponse = {
  data: LocationRecord[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

const PAGE_SIZE = 10;

export default function DeviceInformationPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const deviceId = params.deviceId as string;

  const [locations, setLocations] = useState<LocationRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    setDateFrom(searchParams.get('dateFrom') ?? '');
    setDateTo(searchParams.get('dateTo') ?? '');
  }, [searchParams]);

  const fetchLocations = useCallback(() => {
    if (!deviceId) return;
    const url = new URL(`/api/device/information/${encodeURIComponent(deviceId)}`, window.location.origin);
    url.searchParams.set('page', String(page));
    url.searchParams.set('limit', String(PAGE_SIZE));
    if (dateFrom) url.searchParams.set('dateFrom', dateFrom);
    if (dateTo) url.searchParams.set('dateTo', dateTo);

    setLoading(true);
    setError(null);
    fetch(url.toString())
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar ubicaciones');
        return res.json();
      })
      .then((body: ApiResponse) => {
        setLocations(body.data);
        setTotal(body.total);
        setTotalPages(body.totalPages);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [deviceId, page, dateFrom, dateTo]);

  useEffect(() => {
    fetchLocations();
  }, [fetchLocations]);

  const applyFilters = () => {
    const q = new URLSearchParams();
    q.set('page', '1');
    if (dateFrom) q.set('dateFrom', dateFrom);
    if (dateTo) q.set('dateTo', dateTo);
    router.push(`${paths.deviceInformation(deviceId)}?${q.toString()}`);
  };

  const goToPage = (p: number) => {
    const q = new URLSearchParams(searchParams.toString());
    q.set('page', String(p));
    router.push(`${paths.deviceInformation(deviceId)}?${q.toString()}`);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
          <Link
            href={paths.home}
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← Volver
          </Link>
          <h1 className="text-lg font-semibold text-black dark:text-zinc-50">
            Información del dispositivo
          </h1>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          Device ID: <span className="font-mono text-black dark:text-zinc-200">{deviceId}</span>
        </p>

        <section className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
          <h2 className="mb-3 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
            Filtros por fecha y hora
          </h2>
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500">Desde</span>
              <input
                type="datetime-local"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="rounded border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-zinc-500">Hasta</span>
              <input
                type="datetime-local"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="rounded border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </label>
            <button
              type="button"
              onClick={applyFilters}
              className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-200 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Aplicar
            </button>
          </div>
        </section>

        {loading && (
          <p className="text-sm text-zinc-500">Cargando ubicaciones…</p>
        )}
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {!loading && !error && locations.length === 0 && (
          <p className="text-sm text-zinc-500">No hay ubicaciones registradas.</p>
        )}
        {!loading && !error && locations.length > 0 && (
          <>
            <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
              Total: {total} ubicación{total !== 1 ? 'es' : ''}
            </p>
            <div className="overflow-x-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
                  <tr>
                    <th className="px-4 py-3 font-medium text-zinc-600 dark:text-zinc-300">id</th>
                    <th className="px-4 py-3 font-medium text-zinc-600 dark:text-zinc-300">device_id</th>
                    <th className="px-4 py-3 font-medium text-zinc-600 dark:text-zinc-300">latitude</th>
                    <th className="px-4 py-3 font-medium text-zinc-600 dark:text-zinc-300">longitude</th>
                    <th className="px-4 py-3 font-medium text-zinc-600 dark:text-zinc-300">created_at</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-800 dark:text-zinc-200">
                  {locations.map((loc) => (
                    <tr
                      key={loc.id}
                      className="border-t border-zinc-100 dark:border-zinc-800"
                    >
                      <td className="whitespace-nowrap px-4 py-2 font-mono text-xs">{loc.id}</td>
                      <td className="whitespace-nowrap px-4 py-2 font-mono text-xs">{loc.device_id}</td>
                      <td className="px-4 py-2 font-mono text-xs">{loc.latitude}</td>
                      <td className="px-4 py-2 font-mono text-xs">{loc.longitude}</td>
                      <td className="whitespace-nowrap px-4 py-2 font-mono text-xs">{loc.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <div className="mt-4 flex justify-center">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={goToPage}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
