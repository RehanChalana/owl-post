import type { NoteInput } from '../../shared/types'

export type CreatedNote = {
  id: string
  url: string
  expiresAt: string
}

export async function createNote(input: NoteInput): Promise<CreatedNote> {
  const res = await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  const data = (await res.json().catch(() => ({}))) as { error?: string; url?: string }
  if (!res.ok) {
    throw new Error(
      data.error ?? 'The owl could not reach the post office. Check your connection and try again.',
    )
  }
  if (typeof data.url !== 'string') {
    throw new Error('The owl could not reach the post office. Check your connection and try again.')
  }
  return data as CreatedNote
}
