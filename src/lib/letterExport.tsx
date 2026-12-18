import type { HandwritingId, ThemeId } from '../../shared/constants'
import { CornerFlourish, LetterCrest, OwlPostmark } from '../components/Ornaments'
import { handwritingById, themeById } from './themes'

export type LetterArtworkOptions = {
  message: string
  recipientName?: string | null
  senderName?: string | null
  theme: ThemeId
  handwriting: HandwritingId
}

export type LetterArtwork = {
  svg: string
  width: number
  height: number
  paper: string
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

const fontUrlCache = new Map<string, Promise<string>>()
const fontCssCache = new Map<string, Promise<string>>()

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

function fetchFontDataUrl(url: string): Promise<string> {
  const cached = fontUrlCache.get(url)
  if (cached) return cached
  const pending = (async () => {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Could not load font for export.')
    const bytes = new Uint8Array(await response.arrayBuffer())
    let binary = ''
    const chunk = 0x8000
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
    }
    const format = url.includes('.woff2') ? 'woff2' : 'woff'
    return `data:font/${format};base64,${btoa(binary)}`
  })()
  fontUrlCache.set(url, pending)
  return pending
}

async function buildFontCss(faces: FontFaceInfo[]): Promise<string> {
  if (!faces.length) return ''
  const key = faces.map((face) => `${face.family}|${face.style}|${face.weight}|${face.url}`).join('::')
  const cached = fontCssCache.get(key)
  if (cached) return cached
  const pending = (async () => {
    const rules = await Promise.all(
      faces.map(async (face) => {
        try {
          const absolute = new URL(face.url, document.baseURI).href
          const dataUrl = await fetchFontDataUrl(absolute)
          const format = face.url.includes('.woff2') ? 'woff2' : 'woff'
          return `@font-face{font-family:'${face.family.replace(/'/g, "\\'")}';font-style:${face.style};font-weight:${face.weight};src:url(${dataUrl}) format('${format}');}`
        } catch {
          return ''
        }
      }),
    )
    return rules.filter(Boolean).join('\n')
  })()
  fontCssCache.set(key, pending)
  return pending
}

function addSvgRootAttrs(markup: string, attrs: string): string {
  return markup.replace('<svg ', `<svg ${attrs} `)
}

let serverRendererPromise: Promise<typeof import('react-dom/server')> | null = null
function serverRenderer() {
  serverRendererPromise ??= import('react-dom/server')
  return serverRendererPromise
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

export async function buildLetterArtwork(options: LetterArtworkOptions): Promise<LetterArtwork> {
  const theme = themeById(options.theme)
  const hw = handwritingById(options.handwriting)
  const vars = theme.vars
  const paper = vars['--paper'] ?? '#f7edd6'
  const paperEdge = vars['--paper-edge'] ?? '#ead8b1'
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
  const neededFamilies = new Set([displayFamily, signFamily, bodyFamily])
  const faces = collectFontFaces(neededFamilies)
  await loadFontFaces(faces)
  const fontCss = await buildFontCss(faces)

  const bodyFontSize = BODY_FONT_SIZE * (hw.sizeScale ?? 1)
  const bodyLineHeight = bodyFontSize * BODY_LINE_HEIGHT
  const measureCanvas = document.createElement('canvas')
  const measureCtx = measureCanvas.getContext('2d')
  if (measureCtx) {
    measureCtx.font = `${hw.fontStyle ?? 'normal'} 400 ${bodyFontSize}px ${primaryFamily(hw.fontFamily)}`
  }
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
  const textCommon = 'font-weight="400"'
  const bodyFill = hw.inkColor ?? ink
  const bodyFontFamily = escapeXml(hw.fontFamily)
  const bodyText = lines
    .map((line, index) => {
      if (!line) return ''
      const baseline =
        bodyTop +
        index * bodyLineHeight +
        (bodyLineHeight - bodyFontSize) / 2 +
        bodyFontSize * 0.78
      return `<text x="${left}" y="${round(baseline)}" font-family="${bodyFontFamily}" font-size="${round(bodyFontSize)}" ${textCommon}${hw.fontStyle ? ` font-style="${hw.fontStyle}"` : ''} fill="${bodyFill}" xml:space="preserve">${escapeXml(line)}</text>`
    })
    .filter(Boolean)
    .join('\n')

  const footerBottom = footerTop + footerH
  const signatureBaseline = footerBottom - 4
  const postmarkCenterX = left + POSTMARK_SIZE / 2
  const postmarkCenterY = footerTop + POSTMARK_SIZE / 2

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET_W}" height="${sheetH}" viewBox="0 0 ${SHEET_W} ${sheetH}" role="img">
<title>Owl Post letter</title>
<defs>
<clipPath id="sheetClip"><rect width="${SHEET_W}" height="${sheetH}" rx="${sheetRadius}"/></clipPath>
<radialGradient id="edgeTop" cx="50%" cy="0%" r="82%">
<stop offset="0%" stop-color="${paperEdge}" stop-opacity="0.4"/>
<stop offset="64%" stop-color="${paperEdge}" stop-opacity="0"/>
</radialGradient>
<radialGradient id="edgeBottom" cx="50%" cy="100%" r="78%">
<stop offset="0%" stop-color="${paperEdge}" stop-opacity="0.34"/>
<stop offset="58%" stop-color="${paperEdge}" stop-opacity="0"/>
</radialGradient>
<style><![CDATA[
${fontCss}
]]></style>
</defs>
<g clip-path="url(#sheetClip)">
<rect width="${SHEET_W}" height="${sheetH}" fill="${paper}"/>
<rect width="${SHEET_W}" height="${sheetH}" fill="url(#edgeTop)"/>
<rect width="${SHEET_W}" height="${sheetH}" fill="url(#edgeBottom)"/>
<rect x="10" y="10" width="${SHEET_W - 20}" height="${sheetH - 20}" rx="${frame.radius}" fill="none" stroke="${frame.color}" stroke-opacity="${frame.opacity}" stroke-width="1.2"/>
<rect x="14" y="14" width="${SHEET_W - 28}" height="${sheetH - 28}" rx="${Math.max(frame.radius - 1, 1)}" fill="none" stroke="${frame.color}" stroke-opacity="${frame.innerOpacity}" stroke-width="1"/>
${crestSvg}
${cornerSvg('tl', 12, 12)}
${cornerSvg('tr', SHEET_W - 12 - CORNER_SIZE, 12)}
${cornerSvg('bl', 12, sheetH - 12 - CORNER_SIZE)}
${cornerSvg('br', SHEET_W - 12 - CORNER_SIZE, sheetH - 12 - CORNER_SIZE)}
${recipient ? `<text x="${left}" y="${round(recipientY)}" font-family="${escapeXml(fontSign)}" font-size="${RECIPIENT_FONT_SIZE}" font-weight="600" fill="${inkEmerald}">${escapeXml(`To ${recipient},`)}</text>` : ''}
${bodyText}
<g opacity="0.52" transform="rotate(-11 ${round(postmarkCenterX)} ${round(postmarkCenterY)})">${postmarkSvg}</g>
${sender ? `<text x="${SHEET_W - left}" y="${round(signatureBaseline)}" font-family="${escapeXml(fontSign)}" font-size="${SIGNATURE_FONT_SIZE}" font-weight="600" text-anchor="end" fill="${inkEmerald}">${escapeXml(`— ${sender}`)}</text>` : ''}
</g>
</svg>`

  return { svg, width: SHEET_W, height: sheetH, paper }
}

export async function renderLetterArtworkToCanvas(
  artwork: LetterArtwork,
  targetWidth = 2480,
): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(new Blob([artwork.svg], { type: 'image/svg+xml;charset=utf-8' }))
  try {
    const image = new Image()
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = () => reject(new Error('Could not render the letter SVG.'))
      image.src = url
    })
    if (typeof image.decode === 'function') {
      try {
        await image.decode()
      } catch {
        // Some browsers reject decode on SVG images after load.
      }
    }
    const scale = targetWidth / artwork.width
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(artwork.width * scale)
    canvas.height = Math.round(artwork.height * scale)
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas is unavailable.')
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.fillStyle = artwork.paper
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function downloadLetterSvg(options: LetterArtworkOptions): Promise<void> {
  const artwork = await buildLetterArtwork(options)
  const url = URL.createObjectURL(
    new Blob([artwork.svg], { type: 'image/svg+xml;charset=utf-8' }),
  )
  const link = document.createElement('a')
  link.href = url
  link.download = 'owl-post-letter.svg'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
