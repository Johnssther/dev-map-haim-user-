import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

type LocationRow = {
  id: string;
  device_id: string;
  latitude: string;
  longitude: string;
  created_at: string;
};

/**
 * GET /api/devices/[deviceId]/locations — Ubicaciones de un dispositivo.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    /*
    const { rows } = await query<LocationRow>(
      `SELECT id, device_id, latitude, longitude, created_at
       FROM locations
       WHERE device_id::text = $1
       ORDER BY created_at DESC`,
      [deviceId]
    );  */

    const { rows } = await query<LocationRow>(
      `SELECT id, latitude, longitude, created_at
       FROM locations
       WHERE device_id = 'gps_001'
       ORDER BY created_at DESC`
    );

    const locations = rows.map((row) => ({
      id: row.id,
      device_id: row.device_id,
      latitude: Number(row.latitude),
      longitude: Number(row.longitude),
      created_at: row.created_at,
      createdAt: row.created_at,
    }));

    return NextResponse.json(locations);
  } catch (error) {
    console.error('GET /api/devices/[deviceId]/locations error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Error al obtener ubicaciones',
      },
      { status: 500 }
    );
  }
}
