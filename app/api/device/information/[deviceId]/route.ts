import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

type LocationRow = {
  id: string;
  device_id: string;
  latitude: string;
  longitude: string;
  created_at: string;
};

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

/**
 * GET /api/device/information/[deviceId]
 * Query: page, limit, dateFrom (ISO), dateTo (ISO)
 * Respuesta: { data, total, page, limit, totalPages }
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ deviceId: string }> }
) {
  try {
    const { deviceId } = await params;
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') ?? String(DEFAULT_PAGE), 10) || DEFAULT_PAGE);
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(1, parseInt(searchParams.get('limit') ?? String(DEFAULT_LIMIT), 10) || DEFAULT_LIMIT)
    );
    const dateFrom = searchParams.get('dateFrom') ?? undefined;
    const dateTo = searchParams.get('dateTo') ?? undefined;



    const conditions = ['device_id::text = $1'];
    const values: (string | number)[] = ['gps_001'];
    let paramIndex = 2;
    if (dateFrom) {
      conditions.push(`created_at >= $${paramIndex}`);
      values.push(dateFrom);
      paramIndex += 1;
    }
    if (dateTo) {
      conditions.push(`created_at <= $${paramIndex}`);
      values.push(dateTo);
      paramIndex += 1;
    }
    const whereClause = conditions.join(' AND ');

    const countResult = await query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM locations WHERE ${whereClause}`,
      values
    );
    const total = parseInt(countResult.rows[0]?.count ?? '0', 10);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(page, totalPages);
    const offset = (currentPage - 1) * limit;

    const { rows } = await query<LocationRow>(
      `SELECT id, device_id, latitude, longitude, created_at
       FROM locations
       WHERE ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...values, limit, offset]
    );

    const data = rows.map((row) => ({
      id: row.id,
      device_id: row.device_id,
      latitude: Number(row.latitude),
      longitude: Number(row.longitude),
      created_at: row.created_at,
    }));

    return NextResponse.json({
      data,
      total,
      page: currentPage,
      limit,
      totalPages,
    });
  } catch (error) {
    console.error('GET /api/device/information/[deviceId] error:', error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Error al obtener información del dispositivo',
      },
      { status: 500 }
    );
  }
}
