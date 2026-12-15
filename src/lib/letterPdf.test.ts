import { describe, expect, it } from 'vitest'
import { buildPdfFromJpeg } from './letterPdf'

describe('buildPdfFromJpeg', () => {
  it('builds a single-page PDF wrapping the JPEG', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9])
    const pdf = buildPdfFromJpeg(jpeg, 1240, 1754, 595.28, 842)
    const text = new TextDecoder('latin1').decode(pdf)

    expect(text.startsWith('%PDF-1.4\n')).toBe(true)
    expect(text).toContain('/Width 1240 /Height 1754')
    expect(text).toContain('/Filter /DCTDecode /Length 4')
    expect(text).toContain('/MediaBox [0 0 595.28 842]')
    expect(text).toContain('xref\n0 6\n0000000000 65535 f \n')
    expect(text.trimEnd().endsWith('%%EOF')).toBe(true)
    expect(text.slice(-40)).toContain('startxref')
  })
})
