import { LIMITS, OWL_IDS, THEME_IDS } from './constants'
import type { OwlId, ThemeId } from './constants'
import type { NoteInput } from './types'

type Result = { ok: true; value: NoteInput } | { ok: false; error: string }

function cleanName(value: unknown): string | null | undefined {
  if (value == null) return undefined
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (trimmed.length > LIMITS.name) return null
  return trimmed || undefined
}

export function validateNote(input: unknown): Result {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Invalid request.' }
  }

  const raw = input as Record<string, unknown>

  if (typeof raw.message !== 'string' || !raw.message.trim()) {
    return { ok: false, error: 'Write a message first.' }
  }

  const message = raw.message.trim()
  if (message.length > LIMITS.message) {
    return { ok: false, error: `Keep the letter under ${LIMITS.message} characters.` }
  }

  if (!THEME_IDS.includes(raw.theme as ThemeId)) {
    return { ok: false, error: 'Pick a paper theme.' }
  }

  if (!OWL_IDS.includes(raw.owl as OwlId)) {
    return { ok: false, error: 'Pick an owl.' }
  }

  const senderName = cleanName(raw.senderName)
  if (senderName === null) {
    return { ok: false, error: 'That sender name is too long.' }
  }

  const recipientName = cleanName(raw.recipientName)
  if (recipientName === null) {
    return { ok: false, error: 'That recipient name is too long.' }
  }

  return {
    ok: true,
    value: {
      message,
      senderName,
      recipientName,
      theme: raw.theme as ThemeId,
      owl: raw.owl as OwlId,
    },
  }
}
