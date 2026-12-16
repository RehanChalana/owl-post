import type { VercelRequest, VercelResponse } from '@vercel/node'
import { NOTE_DEFAULTS } from '../shared/constants.js'
import { expiryFrom } from '../shared/expiry.js'
import { createNoteId } from '../shared/id.js'
import { validateNote } from '../shared/validate.js'
import { db, ensureNotesColumns } from './_lib/db.js'
import { underRateLimit } from './_lib/rate-limit.js'

function baseUrl(req: VercelRequest) {
  const forwardedHost = req.headers['x-forwarded-host']
  const host =
    (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) ||
    req.headers.host ||
    'localhost:5173'
  const forwardedProto = req.headers['x-forwarded-proto']
  const proto =
    (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)?.split(',')[0] ||
    'https'
  return `${proto}://${host}`
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ error: 'Method not allowed.' })
    return
  }

  let body: unknown
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  } catch {
    res.status(400).json({ error: 'Invalid request.' })
    return
  }

  const parsed = validateNote(body)
  if (!parsed.ok) {
    res.status(400).json({ error: parsed.error })
    return
  }

  try {
    await ensureNotesColumns()

    if (!(await underRateLimit(req))) {
      res.status(429).json({ error: 'A few too many letters. Try again in an hour.' })
      return
    }

    const expiresAt = expiryFrom()
    const { message, senderName, recipientName, theme, owl, seal, handwriting, envelope, music, ornament } =
      parsed.value

    for (let attempt = 0; attempt < 3; attempt++) {
      const id = createNoteId()
      try {
        await db()`
          INSERT INTO notes (
            id, message, sender_name, recipient_name, theme, owl,
            seal, handwriting, envelope, music, ornament, expires_at
          )
          VALUES (
            ${id}, ${message}, ${senderName ?? null}, ${recipientName ?? null},
            ${theme}, ${owl},
            ${seal ?? NOTE_DEFAULTS.seal},
            ${handwriting ?? NOTE_DEFAULTS.handwriting},
            ${envelope ?? NOTE_DEFAULTS.envelope},
            ${music ?? NOTE_DEFAULTS.music},
            ${ornament ?? NOTE_DEFAULTS.ornament},
            ${expiresAt.toISOString()}
          )
        `
        res.status(201).json({
          id,
          url: `${baseUrl(req)}/m/${id}`,
          expiresAt: expiresAt.toISOString(),
        })
        return
      } catch (error) {
        if ((error as { code?: string }).code === '23505') continue
        throw error
      }
    }

    res.status(500).json({ error: 'Could not seal the letter. Try again.' })
  } catch (error) {
    console.error('create note failed', error)
    res.status(500).json({ error: 'Could not seal the letter. Try again.' })
  }
}
