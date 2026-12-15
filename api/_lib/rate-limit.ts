import { createHash } from 'node:crypto'
import type { VercelRequest } from '@vercel/node'
import { LIMITS } from '../../shared/constants.js'
import { db } from './db.js'

function clientKey(req: VercelRequest) {
  const forwarded = req.headers['x-forwarded-for']
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]
  const ip = first?.trim() || req.headers['x-real-ip'] || 'unknown'
  const salt = process.env.IP_HASH_SALT || 'owl-post'
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32)
}

export async function underRateLimit(req: VercelRequest) {
  const rows = (await db()`
    INSERT INTO rate_limits (key, window_start, count)
    VALUES (${clientKey(req)}, date_trunc('hour', now()), 1)
    ON CONFLICT (key, window_start)
    DO UPDATE SET count = rate_limits.count + 1
    RETURNING count
  `) as unknown as { count: number }[]

  return Number(rows[0]?.count ?? 1) <= LIMITS.createsPerHour
}
