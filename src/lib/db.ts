import { Pool, type PoolClient } from 'pg';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn(
    'DATABASE_URL no está definida. Crea un archivo .env con DATABASE_URL=postgresql://user:password@host:port/database'
  );
}

/**
 * Pool de conexiones a PostgreSQL (singleton).
 * Usar solo en el servidor: API routes, Server Components, server actions.
 */
let pool: Pool | null = null;

function getPool(): Pool {
  if (!pool) {
    if (!connectionString) {
      throw new Error(
        'DATABASE_URL es requerida. Configura la variable en .env'
      );
    }
    const isLocalhost =
      connectionString.includes('@localhost') ||
      connectionString.includes('@127.0.0.1');
    const forceNoSsl = process.env.DATABASE_SSL === 'false' || process.env.DATABASE_SSL === '0';
    const useSsl = forceNoSsl ? false : process.env.DATABASE_SSL === 'true' || process.env.DATABASE_SSL === '1' || !isLocalhost;
    // Por defecto no verificar certificado en conexiones remotas (evita "self-signed certificate" con RDS/cloud)
    const rejectUnauthorized =
      process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === 'true' || process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === '1';

    pool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
      ...(useSsl && {
        ssl: { rejectUnauthorized },
      }),
    });
  }
  return pool;
}

/**
 * Obtiene un cliente del pool para ejecutar queries.
 * En Server Components o API routes: await query('SELECT * FROM users').
 */
export async function query<T = unknown>(
  text: string,
  values?: unknown[]
): Promise<{ rows: T[]; rowCount: number | null }> {
  const client = await getPool().connect();
  try {
    const result = await client.query(text, values);
    return { rows: result.rows as T[], rowCount: result.rowCount };
  } finally {
    client.release();
  }
}

/**
 * Obtiene el pool (para uso avanzado o transacciones).
 */
export function getDbPool(): Pool {
  return getPool();
}

/**
 * Ejecuta una función con un cliente dedicado (útil para transacciones).
 */
export async function withClient<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const client = await getPool().connect();
  try {
    return await fn(client);
  } finally {
    client.release();
  }
}
