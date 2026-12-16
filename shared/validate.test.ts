import { describe, expect, it } from 'vitest'
import { validateNote } from './validate'

const base = {
  message: 'Hello from the owl.',
  theme: 'midnight',
  owl: 'perched',
}

describe('validateNote', () => {
  it('accepts a valid note and trims values', () => {
    const result = validateNote({
      ...base,
      message: '  Hello from the owl.  ',
      senderName: '  Rehan ',
      recipientName: ' Mia ',
    })

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.value.message).toBe('Hello from the owl.')
    expect(result.value.senderName).toBe('Rehan')
    expect(result.value.recipientName).toBe('Mia')
  })

  it('drops blank optional names', () => {
    const result = validateNote({ ...base, senderName: '   ', recipientName: '' })
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.value.senderName).toBeUndefined()
    expect(result.value.recipientName).toBeUndefined()
  })

  it('rejects an empty message', () => {
    expect(validateNote({ ...base, message: '   ' }).ok).toBe(false)
  })

  it('rejects a message over 1000 characters', () => {
    expect(validateNote({ ...base, message: 'x'.repeat(1001) }).ok).toBe(false)
  })

  it('rejects unknown themes and owls', () => {
    expect(validateNote({ ...base, theme: 'hogwarts' }).ok).toBe(false)
    expect(validateNote({ ...base, owl: 'hedwig' }).ok).toBe(false)
  })

  it('defaults optional customization fields and validates explicit ones', () => {
    const defaulted = validateNote(base)
    expect(defaulted.ok).toBe(true)
    if (defaulted.ok) {
      expect(defaulted.value.seal).toBe('crest')
      expect(defaulted.value.handwriting).toBe('quill')
      expect(defaulted.value.envelope).toBe('parchment')
      expect(defaulted.value.music).toBe('celesta')
      expect(defaulted.value.ornament).toBe('winged')
    }

    const customized = validateNote({
      ...base,
      seal: 'snitch',
      handwriting: 'emerald',
      envelope: 'howler',
      music: 'hearth',
      ornament: 'ivy',
    })
    expect(customized.ok).toBe(true)
    if (customized.ok) {
      expect(customized.value.seal).toBe('snitch')
      expect(customized.value.handwriting).toBe('emerald')
      expect(customized.value.envelope).toBe('howler')
      expect(customized.value.music).toBe('hearth')
      expect(customized.value.ornament).toBe('ivy')
    }

    expect(validateNote({ ...base, seal: 'unknown' }).ok).toBe(false)
    expect(validateNote({ ...base, handwriting: 'comic-sans' }).ok).toBe(false)
    expect(validateNote({ ...base, envelope: 'cardboard' }).ok).toBe(false)
    expect(validateNote({ ...base, music: 'techno' }).ok).toBe(false)
    expect(validateNote({ ...base, ornament: 'lace' }).ok).toBe(false)
  })

  it('rejects names over 50 characters', () => {
    expect(validateNote({ ...base, senderName: 'x'.repeat(51) }).ok).toBe(false)
  })
})
