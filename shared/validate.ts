import {
  ENVELOPE_IDS,
  HANDWRITING_IDS,
  LIMITS,
  MUSIC_IDS,
  NOTE_DEFAULTS,
  ORNAMENT_IDS,
  OWL_IDS,
  SEAL_IDS,
  THEME_IDS,
} from './constants.js'
import type { OwlId, ThemeId } from './constants.js'
import type { NoteInput } from './types.js'

type Result = { ok: true; value: NoteInput } | { ok: false; error: string }

function cleanName(value: unknown): string | null | undefined {
  if (value == null) return undefined
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (trimmed.length > LIMITS.name) return null
  return trimmed || undefined
}

function parseOptionalEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T | null {
  if (value == null) return fallback
  if (typeof value !== 'string' || !allowed.includes(value as T)) return null
  return value as T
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

  const seal = parseOptionalEnum(raw.seal, SEAL_IDS, NOTE_DEFAULTS.seal)
  if (!seal) {
    return { ok: false, error: 'Pick a wax seal.' }
  }

  const handwriting = parseOptionalEnum(
    raw.handwriting,
    HANDWRITING_IDS,
    NOTE_DEFAULTS.handwriting,
  )
  if (!handwriting) {
    return { ok: false, error: 'Pick a handwriting style.' }
  }

  const envelope = parseOptionalEnum(raw.envelope, ENVELOPE_IDS, NOTE_DEFAULTS.envelope)
  if (!envelope) {
    return { ok: false, error: 'Pick an envelope style.' }
  }

  const music = parseOptionalEnum(raw.music, MUSIC_IDS, NOTE_DEFAULTS.music)
  if (!music) {
    return { ok: false, error: 'Pick an ambience track.' }
  }

  const ornament = parseOptionalEnum(raw.ornament, ORNAMENT_IDS, NOTE_DEFAULTS.ornament)
  if (!ornament) {
    return { ok: false, error: 'Pick a page ornament.' }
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
      seal,
      handwriting,
      envelope,
      music,
      ornament,
    },
  }
}
