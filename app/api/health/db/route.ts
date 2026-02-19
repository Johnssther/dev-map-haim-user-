import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

/**
 * GET /api/health/db — Comprueba la conexión a PostgreSQL.
 * Responde con { ok, message } o error 500.
 */
export async function GET() {
  try {
    const { rows } = await query<{ now: string }>('SELECT NOW() as now');
    const now = rows[0]?.now ?? null;
    return NextResponse.json({
      ok: true,
      message: 'Conexión a PostgreSQL correcta',
      now: now ? String(now) : null,
    });
  } catch (error) {
    console.error('DB health check error:', error);
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : 'Error de conexión',
      },
      { status: 500 }
    );
  }
}
