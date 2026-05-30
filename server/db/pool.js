import 'dotenv/config'
import pg from 'pg'

const sslEnabled = process.env.PGSSL === 'true' || process.env.DATABASE_URL?.includes('sslmode=require')

export const dbConfig = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
    }
  : {
      host: process.env.PGHOST || '127.0.0.1',
      port: Number(process.env.PGPORT || 5432),
      user: process.env.PGUSER || 'postgres',
      password: process.env.PGPASSWORD || '',
      database: process.env.PGDATABASE || 'Task-Management-System',
      ssl: sslEnabled ? { rejectUnauthorized: false } : undefined,
    }

export const pool = new pg.Pool(dbConfig)

export async function query(text, params) {
  return pool.query(text, params)
}
