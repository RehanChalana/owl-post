import type { VercelRequest, VercelResponse } from '@vercel/node'
import { db } from '../_lib/db.js'

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  const secret = process.env.CRON_SECRET
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    res.status(401).json({ error: 'Unauthorized.' })
    return
  }

  try {
    const notes = (await db()`
      DELETE FROM notes WHERE expires_at < now() RETURNING id
    `) as unknown as { id: string }[]
    const limits = (await db()`
      DELETE FROM rate_limits WHERE window_start < now() - interval '2 days' RETURNING key
    `) as unknown as { key: string }[]

    res.status(200).json({ ok: true, notes: notes.length, rateLimits: limits.length })
  } catch (error) {
    console.error('cleanup failed', error)
    res.status(500).json({ error: 'Cleanup failed.' })
  }
}
