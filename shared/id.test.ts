import { describe, expect, it } from 'vitest'
import { NOTE_ID_PATTERN } from './constants'
import { createNoteId } from './id'

describe('createNoteId', () => {
  it('creates an 8 character base62 id', () => {
    const id = createNoteId()
    expect(id).toHaveLength(8)
    expect(NOTE_ID_PATTERN.test(id)).toBe(true)
  })

  it('does not repeat across many ids', () => {
    const ids = new Set(Array.from({ length: 1000 }, () => createNoteId()))
    expect(ids.size).toBeGreaterThan(995)
  })
})
