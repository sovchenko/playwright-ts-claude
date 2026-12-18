import sql from 'mssql';
import { config } from '../config.js';

const { db } = config;

export async function withDb<T>(fn: (pool: sql.ConnectionPool) => Promise<T>): Promise<T> {
  const pool = await new sql.ConnectionPool({
    server: db.server,
    port: db.port,
    database: db.database,
    user: db.user,
    password: db.password,
    options: { encrypt: db.encrypt, trustServerCertificate: db.trustServerCertificate },
  }).connect();
  try {
    return await fn(pool);
  } finally {
    await pool.close();
  }
}

export async function query<T = unknown>(text: string): Promise<T[]> {
  return withDb(async (pool) => (await pool.request().query<T>(text)).recordset);
}
