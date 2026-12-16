import type { VercelRequest, VercelResponse } from '@vercel/node'
import { NOTE_DEFAULTS, NOTE_ID_PATTERN } from '../../shared/constants.js'
import { db, ensureNotesColumns } from '../_lib/db.js'

type Row = {
  id: string
  message: string
  sender_name: string | null
  recipient_name: string | null
  theme: string
  owl: string
  seal: string | null
  handwriting: string | null
  envelope: string | null
  music: string | null
  ornament: string | null
  created_at: string | Date
  expires_at: string | Date
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    res.status(405).json({ error: 'Method not allowed.' })
    return
  }

  const raw = req.query.id
  const id = Array.isArray(raw) ? raw[0] : raw
  if (!id || !NOTE_ID_PATTERN.test(id)) {
    res.status(404).json({ error: 'This letter has flown away.' })
    return
  }

  try {
    await ensureNotesColumns()

    const rows = (await db()`
      SELECT id, message, sender_name, recipient_name, theme, owl,
             seal, handwriting, envelope, music, ornament, created_at, expires_at
      FROM notes
      WHERE id = ${id} AND expires_at > now()
    `) as unknown as Row[]

    const row = rows[0]
    if (!row) {
      res.status(404).json({ error: 'This letter has flown away.' })
      return
    }

    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Robots-Tag', 'noindex')
    res.status(200).json({
      id: row.id,
      message: row.message,
      senderName: row.sender_name,
      recipientName: row.recipient_name,
      theme: row.theme,
      owl: row.owl,
      seal: row.seal ?? NOTE_DEFAULTS.seal,
      handwriting: row.handwriting ?? NOTE_DEFAULTS.handwriting,
      envelope: row.envelope ?? NOTE_DEFAULTS.envelope,
      music: row.music ?? NOTE_DEFAULTS.music,
      ornament: row.ornament ?? NOTE_DEFAULTS.ornament,
      createdAt: new Date(row.created_at).toISOString(),
      expiresAt: new Date(row.expires_at).toISOString(),
    })
  } catch (error) {
    console.error('open note failed', error)
    res.status(500).json({ error: 'The owl got lost. Try again.' })
  }
}
