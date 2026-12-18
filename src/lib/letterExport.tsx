import type { HandwritingId, ThemeId } from '../../shared/constants'
import { CornerFlourish, LetterCrest, OwlPostmark } from '../components/Ornaments'
import { handwritingById, themeById } from './themes'

export type LetterExportOptions = {
  message: string
  recipientName?: string | null
  senderName?: string | null
  theme: ThemeId
  handwriting: HandwritingId
}

const SHEET_W = 672
const PAD = 40
const INNER_PAD_X = 8
const INNER_PAD_Y = 6
const CONTENT_W = SHEET_W - PAD * 2 - INNER_PAD_X * 2
const BODY_FONT_SIZE = 1.24 * 16
const BODY_LINE_HEIGHT = 1.78
const RECIPIENT_FONT_SIZE = 1.55 * 16
const SIGNATURE_FONT_SIZE = 1.8 * 16
const CREST_W = 9.5 * 16
const POSTMARK_SIZE = 4.5 * 16
const CORNER_SIZE = 28

type FontFaceInfo = {
  family: string
  style: string
  weight: string
  url: string
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function wrapTextLines(
  message: string,
  maxWidth: number,
  measure: (text: string) => number,
): string[] {
  const lines: string[] = []
  for (const paragraph of message.split('\n')) {
    if (paragraph === '') {
      lines.push('')
      continue
    }
    let current = ''
    for (const word of paragraph.split(' ')) {
      const candidate = current ? `${current} ${word}` : word
      if (measure(candidate) <= maxWidth) {
        current = candidate
        continue
      }
      if (current) {
        lines.push(current)
        current = ''
      }
      if (measure(word) <= maxWidth) {
        current = word
        continue
      }
      let rest = word
      while (rest) {
        let count = rest.length
        while (count > 1 && measure(rest.slice(0, count)) > maxWidth) count--
        lines.push(rest.slice(0, count))
        rest = rest.slice(count)
      }
    }
    if (current) lines.push(current)
  }
  return lines
}

function primaryFamily(fontFamily: string): string {
  return fontFamily.split(',')[0].trim()
}

function unquote(value: string): string {
  return value.replace(/^['"]|['"]$/g, '').trim()
}

function parseHex(value: string): [number, number, number] {
  let hex = value.replace('#', '').trim()
  if (hex.length === 3) hex = hex.split('').map((char) => char + char).join('')
  const num = Number.parseInt(hex, 16)
  if (Number.isNaN(num) || hex.length !== 6) return [0, 0, 0]
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function mixHex(first: string, second: string, firstWeight: number): string {
  const a = parseHex(first)
  const b = parseHex(second)
  const mix = (i: number) => Math.round(a[i] * firstWeight + b[i] * (1 - firstWeight))
  return `#${[mix(0), mix(1), mix(2)].map((n) => n.toString(16).padStart(2, '0')).join('')}`
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}

function collectFontFaces(families: Set<string>): FontFaceInfo[] {
  if (typeof document === 'undefined') return []
  const wanted = new Set([...families].map((family) => family.toLowerCase()))
  const found = new Map<string, FontFaceInfo>()
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList
    try {
      rules = sheet.cssRules
    } catch {
      continue
    }
    for (const rule of Array.from(rules)) {
      const style = (rule as CSSStyleRule).style as CSSStyleDeclaration | undefined
      if (!style || typeof style.getPropertyValue !== 'function') continue
      const src = style.getPropertyValue('src')
      const familyValue = style.getPropertyValue('font-family')
      if (!src || !familyValue) continue
      const family = unquote(familyValue)
      if (!wanted.has(family.toLowerCase())) continue
      const unicodeRange = style.getPropertyValue('unicode-range').toLowerCase()
      if (unicodeRange && !unicodeRange.includes('u+??')) continue
      const urls = Array.from(src.matchAll(/url\(["']?([^"')]+)["']?\)/g)).map((match) => match[1])
      const url = urls.find((candidate) => candidate.includes('.woff2')) ?? urls[0]
      if (!url) continue
      const fontStyle = style.getPropertyValue('font-style') || 'normal'
      const weight = style.getPropertyValue('font-weight') || '400'
      const key = `${family.toLowerCase()}|${fontStyle}|${weight}`
      if (!found.has(key)) found.set(key, { family, style: fontStyle, weight, url })
    }
  }
  return [...found.values()]
}

async function loadFontFaces(faces: FontFaceInfo[]) {
  if (typeof document === 'undefined' || !('fonts' in document)) return
  await Promise.all(
    faces.map((face) =>
      document.fonts
        .load(`${face.style} ${face.weight} 20px "${face.family}"`, 'Owl Post')
        .catch(() => undefined),
    ),
  )
  if (document.fonts.ready) await document.fonts.ready
}

function pickFontFace(
  faces: FontFaceInfo[],
  family: string,
  style: string,
  weight: number,
): FontFaceInfo | null {
  const familyFaces = faces.filter(
    (face) => face.family.toLowerCase() === family.toLowerCase(),
  )
  if (!familyFaces.length) return null
  const wantItalic = style === 'italic'
  const styled = familyFaces.filter((face) => (face.style === 'italic') === wantItalic)
  const candidates = styled.length ? styled : familyFaces
  const withWeights = candidates
    .map((face) => ({ face, weight: Number.parseFloat(face.weight) || 400 }))
    .sort((a, b) => a.weight - b.weight)
  const exact = withWeights.find((entry) => entry.weight === weight)
  if (exact) return exact.face
  if (weight === 400) {
    const mid = withWeights.find((entry) => entry.weight === 500)
    if (mid) return mid.face
    const above = withWeights.find((entry) => entry.weight > 400)
    if (above) return above.face
    return withWeights[withWeights.length - 1]?.face ?? null
  }
  return (
    withWeights.find((entry) => entry.weight > weight)?.face ??
    withWeights[withWeights.length - 1]?.face ??
    null
  )
}

function addSvgRootAttrs(markup: string, attrs: string): string {
  return markup.replace('<svg ', `<svg ${attrs} `)
}

let serverRendererPromise: Promise<typeof import('react-dom/server')> | null = null
function serverRenderer() {
  serverRendererPromise ??= import('react-dom/server')
  return serverRendererPromise
}

type PaperStop = { offset: string; color: string; opacity: number }
type PaperOverlay =
  | { type: 'linear'; x1: string; y1: string; x2: string; y2: string; stops: PaperStop[] }
  | { type: 'radial'; cx: string; cy: string; r: string; stops: PaperStop[] }

const PAPER_OVERLAYS: Record<ThemeId, PaperOverlay[]> = {
  midnight: [
    {
      type: 'radial',
      cx: '50%',
      cy: '0%',
      r: '78%',
      stops: [
        { offset: '0%', color: '#2a3c7a', opacity: 0.16 },
        { offset: '72%', color: '#2a3c7a', opacity: 0 },
      ],
    },
    {
      type: 'radial',
      cx: '50%',
      cy: '100%',
      r: '70%',
      stops: [
        { offset: '0%', color: '#18224e', opacity: 0.14 },
        { offset: '68%', color: '#18224e', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#d4be8e', opacity: 0.2 },
        { offset: '5%', color: '#d4be8e', opacity: 0 },
        { offset: '95%', color: '#d4be8e', opacity: 0 },
        { offset: '100%', color: '#d4be8e', opacity: 0.2 },
      ],
    },
  ],
  parchment: [
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#683e16', opacity: 0.34 },
        { offset: '7%', color: '#92602a', opacity: 0.12 },
        { offset: '17%', color: '#92602a', opacity: 0 },
        { offset: '83%', color: '#92602a', opacity: 0 },
        { offset: '93%', color: '#92602a', opacity: 0.12 },
        { offset: '100%', color: '#683e16', opacity: 0.34 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '0%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#805222', opacity: 0.18 },
        { offset: '13%', color: '#805222', opacity: 0 },
        { offset: '87%', color: '#683e16', opacity: 0 },
        { offset: '100%', color: '#683e16', opacity: 0.32 },
      ],
    },
    {
      type: 'radial',
      cx: '50%',
      cy: '0%',
      r: '78%',
      stops: [
        { offset: '0%', color: '#be9655', opacity: 0.34 },
        { offset: '72%', color: '#be9655', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#764a20', opacity: 0.26 },
        { offset: '6%', color: '#764a20', opacity: 0 },
        { offset: '94%', color: '#764a20', opacity: 0 },
        { offset: '100%', color: '#764a20', opacity: 0.26 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '0%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#764a20', opacity: 0.16 },
        { offset: '7%', color: '#764a20', opacity: 0 },
        { offset: '93%', color: '#764a20', opacity: 0 },
        { offset: '100%', color: '#764a20', opacity: 0.24 },
      ],
    },
  ],
  snowfall: [
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#ffffff', opacity: 0.95 },
        { offset: '55%', color: '#ffffff', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#8cb7dc', opacity: 0.38 },
        { offset: '8%', color: '#b4d6f0', opacity: 0.14 },
        { offset: '18%', color: '#b4d6f0', opacity: 0 },
        { offset: '82%', color: '#b4d6f0', opacity: 0 },
        { offset: '92%', color: '#b4d6f0', opacity: 0.14 },
        { offset: '100%', color: '#8cb7dc', opacity: 0.38 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '0%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#9ec5e4', opacity: 0.2 },
        { offset: '13%', color: '#9ec5e4', opacity: 0 },
        { offset: '87%', color: '#8cb7dc', opacity: 0 },
        { offset: '100%', color: '#8cb7dc', opacity: 0.34 },
      ],
    },
    {
      type: 'radial',
      cx: '15%',
      cy: '0%',
      r: '72%',
      stops: [
        { offset: '0%', color: '#5892d0', opacity: 0.2 },
        { offset: '76%', color: '#5892d0', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#93bbdf', opacity: 0.24 },
        { offset: '6%', color: '#93bbdf', opacity: 0 },
        { offset: '94%', color: '#93bbdf', opacity: 0 },
        { offset: '100%', color: '#93bbdf', opacity: 0.24 },
      ],
    },
  ],
  hearth: [
    {
      type: 'radial',
      cx: '50%',
      cy: '0%',
      r: '76%',
      stops: [
        { offset: '0%', color: '#d68442', opacity: 0.22 },
        { offset: '70%', color: '#d68442', opacity: 0 },
      ],
    },
    {
      type: 'radial',
      cx: '50%',
      cy: '100%',
      r: '70%',
      stops: [
        { offset: '0%', color: '#a04c20', opacity: 0.2 },
        { offset: '68%', color: '#a04c20', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#d7b994', opacity: 0.2 },
        { offset: '5%', color: '#d7b994', opacity: 0 },
        { offset: '95%', color: '#d7b994', opacity: 0 },
        { offset: '100%', color: '#d7b994', opacity: 0.2 },
      ],
    },
  ],
  archive: [
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#27442b', opacity: 0.34 },
        { offset: '8%', color: '#4a683e', opacity: 0.12 },
        { offset: '18%', color: '#4a683e', opacity: 0 },
        { offset: '82%', color: '#4a683e', opacity: 0 },
        { offset: '92%', color: '#4a683e', opacity: 0.12 },
        { offset: '100%', color: '#27442b', opacity: 0.34 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '0%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#345234', opacity: 0.18 },
        { offset: '14%', color: '#345234', opacity: 0 },
        { offset: '86%', color: '#27442b', opacity: 0 },
        { offset: '100%', color: '#27442b', opacity: 0.3 },
      ],
    },
    {
      type: 'radial',
      cx: '50%',
      cy: '0%',
      r: '74%',
      stops: [
        { offset: '0%', color: '#546e44', opacity: 0.2 },
        { offset: '70%', color: '#546e44', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#3b5232', opacity: 0.24 },
        { offset: '6%', color: '#3b5232', opacity: 0 },
        { offset: '94%', color: '#3b5232', opacity: 0 },
        { offset: '100%', color: '#3b5232', opacity: 0.24 },
      ],
    },
  ],
  dawn: [
    {
      type: 'linear',
      x1: '10%',
      y1: '0%',
      x2: '90%',
      y2: '100%',
      stops: [
        { offset: '0%', color: '#ffd6c6', opacity: 0.55 },
        { offset: '55%', color: '#ffd6c6', opacity: 0 },
      ],
    },
    {
      type: 'radial',
      cx: '82%',
      cy: '0%',
      r: '72%',
      stops: [
        { offset: '0%', color: '#d696aa', opacity: 0.22 },
        { offset: '74%', color: '#d696aa', opacity: 0 },
      ],
    },
    {
      type: 'radial',
      cx: '10%',
      cy: '100%',
      r: '68%',
      stops: [
        { offset: '0%', color: '#e6aa82', opacity: 0.2 },
        { offset: '68%', color: '#e6aa82', opacity: 0 },
      ],
    },
    {
      type: 'linear',
      x1: '0%',
      y1: '0%',
      x2: '100%',
      y2: '0%',
      stops: [
        { offset: '0%', color: '#d9a8a0', opacity: 0.22 },
        { offset: '5%', color: '#d9a8a0', opacity: 0 },
        { offset: '95%', color: '#d9a8a0', opacity: 0 },
        { offset: '100%', color: '#d9a8a0', opacity: 0.22 },
      ],
    },
  ],
}

const FRAME_STYLES: Record<
  ThemeId,
  { color: string; opacity: number; innerOpacity: number; radius: number }
> = {
  midnight: { color: '#b8902e', opacity: 0.78, innerOpacity: 0.42, radius: 6 },
  parchment: { color: '#1e6646', opacity: 0.6, innerOpacity: 0.6, radius: 4 },
  snowfall: { color: '#5b86b5', opacity: 0.58, innerOpacity: 0.28, radius: 2 },
  hearth: { color: '#b06a2c', opacity: 0.6, innerOpacity: 0.6, radius: 10 },
  archive: { color: '#8a7537', opacity: 0.72, innerOpacity: 0.42, radius: 2 },
  dawn: { color: '#c97f8f', opacity: 0.55, innerOpacity: 0.55, radius: 10 },
}

async function loadSvgImage(svg: string): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const image = new Image()
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = () => reject(new Error('Could not render the letter artwork.'))
      image.src = url
    })
    if (typeof image.decode === 'function') {
      try {
        await image.decode()
      } catch {
        // Some browsers reject decode on SVG images after load.
      }
    }
    return image
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function renderLetterToCanvas(
  options: LetterExportOptions,
  targetWidth = 2480,
): Promise<HTMLCanvasElement> {
  const theme = themeById(options.theme)
  const hw = handwritingById(options.handwriting)
  const vars = theme.vars
  const paper = vars['--paper'] ?? '#f7edd6'
  const ink = vars['--ink'] ?? '#261d15'
  const inkEmerald = vars['--ink-emerald'] ?? '#1c5d41'
  const accent = vars['--accent'] ?? '#d4a838'
  const muted = vars['--muted'] ?? '#6c5a44'
  const fontDisplay = vars['--font-display'] ?? '"Cinzel", Georgia, serif'
  const fontSign = vars['--font-sign'] ?? '"Caveat", cursive'
  const sheetRadius = theme.id === 'dawn' ? 18 : 12

  const displayFamily = unquote(primaryFamily(fontDisplay))
  const signFamily = unquote(primaryFamily(fontSign))
  const bodyFamily = unquote(primaryFamily(hw.fontFamily))
  const faces = collectFontFaces(new Set([displayFamily, signFamily, bodyFamily]))
  const signFace = pickFontFace(faces, signFamily, 'normal', 600)
  const bodyFace = pickFontFace(faces, bodyFamily, hw.fontStyle ?? 'normal', 400)
  await loadFontFaces([signFace, bodyFace].filter((face): face is FontFaceInfo => Boolean(face)))

  const signWeight = signFace ? Number.parseFloat(signFace.weight) || 600 : 600
  const bodyWeight = bodyFace ? Number.parseFloat(bodyFace.weight) || 400 : 400
  const bodyFontSize = BODY_FONT_SIZE * (hw.sizeScale ?? 1)
  const bodyLineHeight = bodyFontSize * BODY_LINE_HEIGHT
  const bodyFontSpec = `${hw.fontStyle ?? 'normal'} ${bodyWeight} ${bodyFontSize}px ${primaryFamily(hw.fontFamily)}`

  const measureCanvas = document.createElement('canvas')
  const measureCtx = measureCanvas.getContext('2d')
  if (measureCtx) measureCtx.font = bodyFontSpec
  const measure = (text: string) =>
    measureCtx ? measureCtx.measureText(text).width : text.length * bodyFontSize * 0.5
  const lines = wrapTextLines(options.message.trim(), CONTENT_W, measure)

  const recipient = options.recipientName?.trim() || ''
  const sender = options.senderName?.trim() || ''
  const recipientLineHeight = RECIPIENT_FONT_SIZE * 1.2
  const crestH = (CREST_W * 34) / 180

  let cursor = PAD + INNER_PAD_Y
  const crestY = cursor
  cursor += crestH + 16
  let recipientY = 0
  if (recipient) {
    recipientY = cursor + (recipientLineHeight - RECIPIENT_FONT_SIZE) / 2 + RECIPIENT_FONT_SIZE * 0.78
    cursor += recipientLineHeight + 12
  }
  const bodyTop = cursor
  cursor += Math.max(lines.length, 1) * bodyLineHeight
  cursor += 20.8
  const footerTop = cursor
  const footerH = Math.max(POSTMARK_SIZE, sender ? SIGNATURE_FONT_SIZE * 1.15 : 0)
  const sheetH = Math.ceil(footerTop + footerH + INNER_PAD_Y + PAD)

  const left = PAD + INNER_PAD_X
  const crestX = left + (CONTENT_W - CREST_W) / 2
  const ornamentColor = mixHex(accent, ink, 0.8)
  const cornerColor = mixHex(muted, accent, 0.68)
  const { renderToStaticMarkup } = await serverRenderer()

  const crestSvg = addSvgRootAttrs(
    renderToStaticMarkup(<LetterCrest ornament={theme.ornament} className="" />),
    `x="${round(crestX)}" y="${round(crestY)}" width="${CREST_W}" height="${round(crestH)}" color="${ornamentColor}" style="color:${ornamentColor}"`,
  )
  const cornerSvg = (position: 'tl' | 'tr' | 'bl' | 'br', x: number, y: number) =>
    addSvgRootAttrs(
      renderToStaticMarkup(
        <CornerFlourish position={position} ornament={theme.ornament} className="" />,
      ),
      `x="${round(x)}" y="${round(y)}" width="${CORNER_SIZE}" height="${CORNER_SIZE}" color="${cornerColor}" style="color:${cornerColor}"`,
    )
  const postmarkSvg = addSvgRootAttrs(
    renderToStaticMarkup(<OwlPostmark className="" label="BY OWL POST" />),
    `x="${left}" y="${round(footerTop)}" width="${POSTMARK_SIZE}" height="${POSTMARK_SIZE}" color="${inkEmerald}" style="color:${inkEmerald}"`,
  )

  const frame = FRAME_STYLES[theme.id] ?? FRAME_STYLES.midnight
  const footerBottom = footerTop + footerH
  const signatureBaseline = footerBottom - 4
  const postmarkCenterX = left + POSTMARK_SIZE / 2
  const postmarkCenterY = footerTop + POSTMARK_SIZE / 2

  const overlays = PAPER_OVERLAYS[theme.id] ?? []
  const overlayDefs = overlays
    .map((layer, index) => {
      const stops = layer.stops
        .map(
          (stop) =>
            `<stop offset="${stop.offset}" stop-color="${stop.color}" stop-opacity="${stop.opacity}"/>`,
        )
        .join('')
      if (layer.type === 'linear') {
        return `<linearGradient id="paperLayer${index}" x1="${layer.x1}" y1="${layer.y1}" x2="${layer.x2}" y2="${layer.y2}">${stops}</linearGradient>`
      }
      return `<radialGradient id="paperLayer${index}" cx="${layer.cx}" cy="${layer.cy}" r="${layer.r}">${stops}</radialGradient>`
    })
    .join('')
  const overlayRects = overlays
    .map(
      (_, index) =>
        `<rect width="${SHEET_W}" height="${sheetH}" fill="url(#paperLayer${index})"/>`,
    )
    .join('')

  const backgroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET_W}" height="${sheetH}" viewBox="0 0 ${SHEET_W} ${sheetH}">
<defs>
<clipPath id="sheetClip"><rect width="${SHEET_W}" height="${sheetH}" rx="${sheetRadius}"/></clipPath>
${overlayDefs}
</defs>
<g clip-path="url(#sheetClip)">
<rect width="${SHEET_W}" height="${sheetH}" fill="${paper}"/>
${overlayRects}
<rect x="10" y="10" width="${SHEET_W - 20}" height="${sheetH - 20}" rx="${frame.radius}" fill="none" stroke="${frame.color}" stroke-opacity="${frame.opacity}" stroke-width="1.2"/>
<rect x="14" y="14" width="${SHEET_W - 28}" height="${sheetH - 28}" rx="${Math.max(frame.radius - 1, 1)}" fill="none" stroke="${frame.color}" stroke-opacity="${frame.innerOpacity}" stroke-width="1"/>
${crestSvg}
${cornerSvg('tl', 12, 12)}
${cornerSvg('tr', SHEET_W - 12 - CORNER_SIZE, 12)}
${cornerSvg('bl', 12, sheetH - 12 - CORNER_SIZE)}
${cornerSvg('br', SHEET_W - 12 - CORNER_SIZE, sheetH - 12 - CORNER_SIZE)}
<g opacity="0.52" transform="rotate(-11 ${round(postmarkCenterX)} ${round(postmarkCenterY)})">${postmarkSvg}</g>
</g>
</svg>`

  const backgroundImage = await loadSvgImage(backgroundSvg)
  const scale = targetWidth / SHEET_W
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(SHEET_W * scale)
  canvas.height = Math.round(sheetH * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is unavailable.')
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height)

  ctx.save()
  ctx.scale(scale, scale)
  ctx.textBaseline = 'alphabetic'

  if (recipient) {
    ctx.font = `600 ${RECIPIENT_FONT_SIZE}px ${primaryFamily(fontSign)}`
    ctx.fillStyle = inkEmerald
    ctx.fillText(`To ${recipient},`, left, recipientY)
  }

  ctx.font = bodyFontSpec
  ctx.fillStyle = hw.inkColor ?? ink
  lines.forEach((line, index) => {
    if (!line) return
    const baseline =
      bodyTop +
      index * bodyLineHeight +
      (bodyLineHeight - bodyFontSize) / 2 +
      bodyFontSize * 0.78
    ctx.fillText(line, left, baseline)
  })

  if (sender) {
    ctx.font = `${signWeight} ${SIGNATURE_FONT_SIZE}px ${primaryFamily(fontSign)}`
    ctx.fillStyle = inkEmerald
    ctx.textAlign = 'right'
    ctx.fillText(`— ${sender}`, SHEET_W - left, signatureBaseline)
    ctx.textAlign = 'left'
  }

  ctx.restore()
  return canvas
}

export async function downloadLetterPng(options: LetterExportOptions): Promise<void> {
  const canvas = await renderLetterToCanvas(options, 2480)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Could not prepare the PNG.')
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'owl-post-letter.png'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
