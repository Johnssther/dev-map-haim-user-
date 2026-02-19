import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

type DeviceRow = {
  id: string;
  name: string;
  imei: string;
  user_id: string;
  created_at: string;
  updated_at: string;
};

/**
 * GET /api/devices — Lista todos los dispositivos de la base de datos (sin ubicaciones).
 */
export async function GET() {
  try {
    const { rows } = await query<DeviceRow>(`
      SELECT id, name, imei, user_id, created_at, updated_at
      FROM devices
      ORDER BY name
    `);

    const devices = rows.map((row) => ({
      id: row.id,
      name: row.name,
      imei: row.imei,
      userId: row.user_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));

    return NextResponse.json(devices);
  } catch (error) {
    console.error('GET /api/devices error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Error al obtener dispositivos',
      },
      { status: 500 }
    );
  }
}
