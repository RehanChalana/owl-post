import { describe, expect, it } from 'vitest'
import { escapeXml, wrapTextLines } from './letterExport'

describe('escapeXml', () => {
  it('escapes XML control characters', () => {
    expect(escapeXml(`To Luna & "friends" <3`)).toBe('To Luna &amp; &quot;friends&quot; &lt;3')
  })
})

describe('wrapTextLines', () => {
  const measure = (text: string) => text.length * 10

  it('wraps words to the available width', () => {
    expect(wrapTextLines('one two three four', 130, measure)).toEqual([
      'one two three',
      'four',
    ])
  })

  it('keeps blank lines and breaks very long words', () => {
    expect(wrapTextLines('short\n\nabcdefghij', 60, measure)).toEqual([
      'short',
      '',
      'abcdef',
      'ghij',
    ])
  })
})
