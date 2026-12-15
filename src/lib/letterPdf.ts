import { toCanvas } from 'html-to-image'

type LetterPdfInput = {
  element: HTMLElement
  paper: string
  paperEdge: string
}

const PAGE_W = 595.28

function rgba(hex: string, alpha: number): string {
  const value = hex.replace('#', '')
  const full =
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value
  const num = Number.parseInt(full, 16)
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`
}

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text)
}

export function buildPdfFromJpeg(
  jpeg: Uint8Array,
  width: number,
  height: number,
  pageWidth: number,
  pageHeight: number,
): Uint8Array<ArrayBuffer> {
  const chunks: Uint8Array[] = []
  let length = 0
  const push = (data: string | Uint8Array) => {
    const bytes = typeof data === 'string' ? encode(data) : data
    chunks.push(bytes)
    length += bytes.length
  }

  push('%PDF-1.4\n')
  const offsets = [0]
  const object = (text: string) => {
    offsets.push(length)
    push(text)
  }

  object('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  object('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')
  object(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>\nendobj\n`,
  )

  const content = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ\n`
  object(`4 0 obj\n<< /Length ${content.length} >>\nstream\n${content}endstream\nendobj\n`)

  offsets.push(length)
  push(
    `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
  )
  push(jpeg)
  push('\nendstream\nendobj\n')

  const xrefOffset = length
  let xref = 'xref\n0 6\n0000000000 65535 f \n'
  for (let i = 1; i <= 5; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  push(xref)
  push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`)

  const output = new Uint8Array(length)
  let cursor = 0
  for (const chunk of chunks) {
    output.set(chunk, cursor)
    cursor += chunk.length
  }
  return output
}

export async function downloadLetterPdf(input: LetterPdfInput) {
  if (document.fonts?.ready) await document.fonts.ready

  const background = [
    `radial-gradient(125% 95% at 50% 0%, ${rgba(input.paperEdge, 0.5)}, transparent 58%)`,
    `radial-gradient(100% 100% at 50% 100%, ${rgba(input.paperEdge, 0.65)}, transparent 48%)`,
    input.paper,
  ].join(', ')

  const capture = await toCanvas(input.element, {
    pixelRatio: 2.5,
    cacheBust: true,
    style: {
      margin: '0',
      maxWidth: 'none',
      borderRadius: '0',
      boxShadow: 'none',
      background,
      backgroundBlendMode: 'normal',
    },
  })

  const page = document.createElement('canvas')
  page.width = capture.width
  page.height = capture.height
  const ctx = page.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable.')
  ctx.fillStyle = input.paper
  ctx.fillRect(0, 0, page.width, page.height)
  ctx.drawImage(capture, 0, 0, page.width, page.height)

  const jpeg = await new Promise<Uint8Array>((resolve, reject) => {
    page.toBlob(
      (blob) => {
        if (!blob) return reject(new Error('Could not prepare the PDF.'))
        blob
          .arrayBuffer()
          .then((buffer) => resolve(new Uint8Array(buffer)))
          .catch(reject)
      },
      'image/jpeg',
      0.98,
    )
  })

  const pageHeight = Math.round((PAGE_W * capture.height * 100) / capture.width) / 100
  const pdf = buildPdfFromJpeg(jpeg, capture.width, capture.height, PAGE_W, pageHeight)
  const url = URL.createObjectURL(new Blob([new Uint8Array(pdf)], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'owl-post-letter.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
