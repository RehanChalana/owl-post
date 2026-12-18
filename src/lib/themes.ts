import type { CSSProperties } from 'react'
import type {
  EnvelopeId,
  HandwritingId,
  MusicId,
  OrnamentId,
  OwlId,
  SealId,
  ThemeId,
} from '../../shared/constants'

export type Theme = {
  id: ThemeId
  name: string
  subtitle: string
  description: string
  ornament: OrnamentId
  vars: Record<string, string>
}

export type OwlMeta = {
  id: OwlId
  name: string
  species: string
  tagline: string
  dispatchedLine: string
  quote: string
}

export type SealMeta = {
  id: SealId
  name: string
  description: string
  wax: string
  waxDark: string
  waxHighlight: string
  waxInk: string
}

export type HandwritingMeta = {
  id: HandwritingId
  name: string
  description: string
  fontFamily: string
  sample: string
  inkColor?: string
  fontStyle?: 'italic'
  sizeScale?: number
}

export type EnvelopeMeta = {
  id: EnvelopeId
  name: string
  description: string
}

export type MusicMeta = {
  id: MusicId
  name: string
  description: string
}



export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'Astronomy Tower',
    subtitle: 'Midnight Post',
    description: 'Starry indigo skies, burnished brass, and warm vellum.',
    ornament: 'celestial',
    vars: {
      '--bg': '#080d22',
      '--bg-2': '#121a38',
      '--bg-ink': '#f6ecd8',
      '--bg-muted': '#b2a891',
      '--paper': '#f7edd6',
      '--paper-edge': '#ead8b1',
      '--paper-line': '#d4be8e',
      '--ink': '#261d15',
      '--ink-emerald': '#1c5d41',
      '--muted': '#6c5a44',
      '--accent': '#d4a838',
      '--on-accent': '#090e22',
      '--error-text': '#ffd7d7',
      '--error-fill': 'rgba(224, 82, 82, 0.14)',
      '--error-line': 'rgba(224, 82, 82, 0.55)',
      '--envelope': '#1b264c',
      '--envelope-fold': '#233160',
      '--envelope-dark': '#2d3e76',
      '--envelope-lining': '#131b38',
      '--owl-shadow': 'rgba(0, 0, 0, 0.38)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", "Iowan Old Style", Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'parchment',
    name: 'Ancient Parchment',
    subtitle: 'Emerald Ink',
    description: 'Aged vellum, emerald-green ink, and a scholar’s desk.',
    ornament: 'ivy',
    vars: {
      '--bg': '#e4d3b3',
      '--bg-2': '#efe3ca',
      '--bg-ink': '#36281c',
      '--bg-muted': '#68543d',
      '--paper': '#fcf4e1',
      '--paper-edge': '#eedcb8',
      '--paper-line': '#d7be92',
      '--ink': '#332519',
      '--ink-emerald': '#195e40',
      '--muted': '#74614b',
      '--accent': '#1e6646',
      '--on-accent': '#fbf3e0',
      '--error-text': '#7a1f1f',
      '--error-fill': 'rgba(180, 60, 50, 0.12)',
      '--error-line': 'rgba(150, 45, 40, 0.45)',
      '--envelope': '#ccb082',
      '--envelope-fold': '#c0a170',
      '--envelope-dark': '#a88754',
      '--envelope-lining': '#8f6f42',
      '--owl-shadow': 'rgba(54, 40, 28, 0.25)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", Georgia, "Times New Roman", serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'snowfall',
    name: 'Hogsmeade Snow',
    subtitle: 'Winter Owlery',
    description: 'Frosted twilight blue, crisp snow paper, and silver light.',
    ornament: 'frost',
    vars: {
      '--bg': '#d7e3f0',
      '--bg-2': '#eaf1f8',
      '--bg-ink': '#1e2f42',
      '--bg-muted': '#475b71',
      '--paper': '#eef6fd',
      '--paper-edge': '#cfe2f2',
      '--paper-line': '#a8c7e2',
      '--ink': '#1e2f42',
      '--ink-emerald': '#26536e',
      '--muted': '#566b81',
      '--accent': '#3b5d85',
      '--on-accent': '#ffffff',
      '--error-text': '#7a1f1f',
      '--error-fill': 'rgba(180, 60, 50, 0.12)',
      '--error-line': 'rgba(150, 45, 40, 0.45)',
      '--envelope': '#b4cae0',
      '--envelope-fold': '#a4bdd6',
      '--envelope-dark': '#8ba9c7',
      '--envelope-lining': '#6c8cad',
      '--owl-shadow': 'rgba(30, 47, 66, 0.2)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", Optima, Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'hearth',
    name: 'Common Room Hearth',
    subtitle: 'Scarlet & Gold',
    description: 'Crackling firelight, mahogany wood, and warm amber.',
    ornament: 'winged',
    vars: {
      '--bg': '#221210',
      '--bg-2': '#351d19',
      '--bg-ink': '#f8e9d4',
      '--bg-muted': '#c8aa8f',
      '--paper': '#f8e9d2',
      '--paper-edge': '#e9d0ad',
      '--paper-line': '#d7b994',
      '--ink': '#301f19',
      '--ink-emerald': '#264e3a',
      '--muted': '#7b5b47',
      '--accent': '#df9a3a',
      '--on-accent': '#221210',
      '--error-text': '#ffb3ab',
      '--error-fill': 'rgba(224, 82, 82, 0.18)',
      '--error-line': 'rgba(224, 82, 82, 0.5)',
      '--envelope': '#642420',
      '--envelope-fold': '#732b26',
      '--envelope-dark': '#883a32',
      '--envelope-lining': '#481815',
      '--owl-shadow': 'rgba(0, 0, 0, 0.38)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", Baskerville, Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'archive',
    name: 'Restricted Archive',
    subtitle: 'Moss Vellum',
    description: 'Deep forest shelving, bronze light, and aged moss vellum.',
    ornament: 'gothic',
    vars: {
      '--bg': '#0f1a14',
      '--bg-2': '#1b2b21',
      '--bg-ink': '#e9e2c8',
      '--bg-muted': '#a3ad96',
      '--paper': '#dfe5c4',
      '--paper-edge': '#bcc79b',
      '--paper-line': '#8e9b68',
      '--ink': '#1d2a18',
      '--ink-emerald': '#1d4a34',
      '--muted': '#566449',
      '--accent': '#c9a24a',
      '--on-accent': '#0d1712',
      '--error-text': '#ffd7d7',
      '--error-fill': 'rgba(224, 82, 82, 0.14)',
      '--error-line': 'rgba(224, 82, 82, 0.55)',
      '--envelope': '#24382b',
      '--envelope-fold': '#2b4334',
      '--envelope-dark': '#385844',
      '--envelope-lining': '#18261d',
      '--owl-shadow': 'rgba(0, 0, 0, 0.35)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'dawn',
    name: 'Dawn Owlery',
    subtitle: 'Rose Gold',
    description: 'Dusky plum skies, blush deckled paper, and first light.',
    ornament: 'sunrise',
    vars: {
      '--bg': '#2b1930',
      '--bg-2': '#3c2440',
      '--bg-ink': '#f8e9e0',
      '--bg-muted': '#c6aab2',
      '--paper': '#fbe9e4',
      '--paper-edge': '#f0cec7',
      '--paper-line': '#d9a8a0',
      '--ink': '#3a2330',
      '--ink-emerald': '#8a3f58',
      '--muted': '#755c66',
      '--accent': '#e2ad74',
      '--on-accent': '#25142a',
      '--error-text': '#ffd7d7',
      '--error-fill': 'rgba(224, 82, 82, 0.16)',
      '--error-line': 'rgba(224, 82, 82, 0.55)',
      '--envelope': '#5a3350',
      '--envelope-fold': '#6a3d5e',
      '--envelope-dark': '#7d4b70',
      '--envelope-lining': '#41243b',
      '--owl-shadow': 'rgba(43, 25, 48, 0.28)',
      '--font-display': '"Cinzel", "IM Fell English", Georgia, serif',
      '--font-letter': '"IM Fell English", Palatino, Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
]

export const OWLS: OwlMeta[] = [
  {
    id: 'perched',
    name: 'Barnaby',
    species: 'Warm baritone hoot',
    tagline: 'Cozy satchel & oak twig',
    dispatchedLine: 'Barnaby buckled his leather satchel, gave a gentle hoot, and soared into the dusk.',
    quote: 'Hoo-hoo, right this way!',
  },
  {
    id: 'flying',
    name: 'Pip',
    species: 'Bright snowy trill',
    tagline: 'Scarlet scarf in mid-flight',
    dispatchedLine: 'Pip caught the night wind in her snowy wings, your letter tucked safely in her claws.',
    quote: "I'm getting late!",
  },
  {
    id: 'sleepy',
    name: 'Bramble',
    species: 'Sleepy sighing hoot',
    tagline: 'Starry nightcap & spectacles',
    dispatchedLine: 'Bramble blinked awake behind his spectacles, yawned a soft hoot, and drifted skyward.',
    quote: "I'm sleepy...",
  },
  {
    id: 'happy',
    name: 'Pippin',
    species: 'Bubbly double chirp',
    tagline: 'Crooked hat & golden quill',
    dispatchedLine: 'Pippin gave a cheerful chirp-hoot under his crooked hat and vanished into the stars.',
    quote: 'Oh! A letter for you!',
  },
]

export const SEALS: SealMeta[] = [
  {
    id: 'crest',
    name: 'Owlery Crest',
    description: 'Deep crimson wax',
    wax: '#a8292d',
    waxDark: '#691418',
    waxHighlight: '#e16460',
    waxInk: '#f8e0aa',
  },
  {
    id: 'snitch',
    name: 'Winged Snitch',
    description: 'Burnished gold wax',
    wax: '#c89422',
    waxDark: '#7a540c',
    waxHighlight: '#f4cf6a',
    waxInk: '#fff4d1',
  },
  {
    id: 'stag',
    name: 'Silver Stag',
    description: 'Patronus sapphire wax',
    wax: '#2a4c84',
    waxDark: '#16294b',
    waxHighlight: '#6289c9',
    waxInk: '#e3f1ff',
  },
  {
    id: 'phoenix',
    name: 'Phoenix Flame',
    description: 'Ember scarlet wax',
    wax: '#bd431e',
    waxDark: '#73220b',
    waxHighlight: '#ee7c52',
    waxInk: '#fde6bd',
  },
  {
    id: 'hallows',
    name: 'Elder Sigil',
    description: 'Forest emerald wax',
    wax: '#1d6646',
    waxDark: '#0d3825',
    waxHighlight: '#4ca67e',
    waxInk: '#e8f7dd',
  },
  {
    id: 'owl',
    name: 'Owlery Watcher',
    description: 'Midnight-blue wax',
    wax: '#274a7a',
    waxDark: '#12284a',
    waxHighlight: '#5d82b8',
    waxInk: '#e6f0ff',
  },
  {
    id: 'feather',
    name: 'Night Quill',
    description: 'Charcoal-black wax',
    wax: '#33343b',
    waxDark: '#16171c',
    waxHighlight: '#6b6d78',
    waxInk: '#f0e7d2',
  },
  {
    id: 'key',
    name: "Keeper's Key",
    description: 'Antique copper wax',
    wax: '#9c5a2d',
    waxDark: '#582c10',
    waxHighlight: '#d99862',
    waxInk: '#fff0d8',
  },
  {
    id: 'hourglass',
    name: 'Hourglass Sigil',
    description: 'Amethyst violet wax',
    wax: '#5b3b86',
    waxDark: '#2d1a4b',
    waxHighlight: '#9d7ac7',
    waxInk: '#f1e4ff',
  },
]

export const HANDWRITINGS: HandwritingMeta[] = [
  {
    id: 'quill',
    name: 'Hogwarts Quill',
    description: '17th-century book serif',
    fontFamily: '"IM Fell English", Georgia, serif',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 1,
  },
  {
    id: 'emerald',
    name: 'Emerald Ink',
    description: 'Warm handwritten pen',
    fontFamily: '"Caveat", cursive',
    sample: 'Dear friend, meet me at dusk…',
    inkColor: '#1a5c40',
    sizeScale: 1.28,
  },
  {
    id: 'calligraphy',
    name: 'Grand Flourish',
    description: 'Swirling enchanted script',
    fontFamily: '"Dancing Script", cursive',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 1.18,
  },
  {
    id: 'cursive',
    name: 'Vintage Cursive',
    description: 'Old-fashioned looped hand',
    fontFamily: '"Cedarville Cursive", cursive',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 1.16,
  },
  {
    id: 'memo',
    name: 'Ministry Memo',
    description: 'Clipped typewriter note',
    fontFamily: '"Special Elite", "Courier New", monospace',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 1.02,
  },
  {
    id: 'scholar',
    name: 'Ravenclaw Scholar',
    description: 'Elegant italic book hand',
    fontFamily: '"Cormorant Garamond", Georgia, serif',
    sample: 'Dear friend, meet me at dusk…',
    fontStyle: 'italic',
    sizeScale: 1.16,
  },
  {
    id: 'scribble',
    name: 'Diary Scribble',
    description: 'Loose personal hand',
    fontFamily: '"Homemade Apple", cursive',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 0.86,
  },
  {
    id: 'abbey',
    name: 'Abbey Manuscript',
    description: 'Ancient monastic book hand',
    fontFamily: '"Almendra", Georgia, serif',
    sample: 'Dear friend, meet me at dusk…',
    sizeScale: 1.06,
  },
]

export const ENVELOPES: EnvelopeMeta[] = [
  {
    id: 'parchment',
    name: 'Ministry Parchment',
    description: 'Aged cream cotton with emerald ink label',
  },
  {
    id: 'velvet',
    name: 'Starry Velvet',
    description: 'Midnight-lined stationery with gold constellations',
  },
  {
    id: 'howler',
    name: 'Scarlet Howler',
    description: 'Fiery crimson paper that trembles as it opens',
  },
  {
    id: 'royal',
    name: 'Gilded Ribbon',
    description: 'Ceremonial folio bound in satin & gold corners',
  },
  {
    id: 'kraft',
    name: 'Owlery Parcel',
    description: 'Kraft-brown wrapper tied with twine',
  },
  {
    id: 'forest',
    name: 'Forbidden Forest',
    description: 'Moss-green stock with bronze piping',
  },
  {
    id: 'gift',
    name: 'Yuletide Present',
    description: 'Holly-red wrapper with gold ribbon & bow',
  },
  {
    id: 'lilac',
    name: 'Lilac Post',
    description: 'Soft lavender stock with a plum lining',
  },
]

export const MUSICS: MusicMeta[] = [
  {
    id: 'celesta',
    name: 'Starlight Celesta',
    description: 'Magical music-box waltz',
  },
  {
    id: 'hearth',
    name: 'Common Room Hearth',
    description: 'Crackling fire & soft harp',
  },
  {
    id: 'owlery',
    name: 'Midnight Owlery',
    description: 'Night breeze, hoots & chimes',
  },
  {
    id: 'feast',
    name: 'Great Hall Harp',
    description: 'Warm candlelit harp chords',
  },
  {
    id: 'overture',
    name: 'Owlery Christmas',
    description: 'Sleigh bells and a jolly carol',
  },
  {
    id: 'lullaby',
    name: "Mother's Lament",
    description: 'A slow, prolonged operatic cry',
  },
  {
    id: 'none',
    name: 'Silent Parchment',
    description: 'No background sound',
  },
]

export type ArrivalVariant = 'stars' | 'ink' | 'snow' | 'embers' | 'dust' | 'dawn'

export type ThemeArrival = {
  variant: ArrivalVariant
  captions: [string, string, string]
}

export const THEME_ARRIVALS: Record<ThemeId, ThemeArrival> = {
  midnight: {
    variant: 'stars',
    captions: [
      'Far above the sleeping rooftops, someone wrote you a letter…',
      'They sealed it in {wax} and gave it to an owl.',
      "A star winks. Ah — here's {owl} now!",
    ],
  },
  parchment: {
    variant: 'ink',
    captions: [
      'In a candlelit study, someone dipped a quill and wrote to you…',
      'The ink dried, {wax} pressed into a seal, and an owl was trusted with it.',
      "Dust settles on the old shelves — here's {owl} now!",
    ],
  },
  snowfall: {
    variant: 'snow',
    captions: [
      'Beyond frost-laced windows, someone wrote you a letter…',
      'They sealed it in {wax} and sent it out into the snow.',
      "Snowflakes scatter — here's {owl} now!",
    ],
  },
  hearth: {
    variant: 'embers',
    captions: [
      'Beside a crackling fire, someone wrote you a letter…',
      'They sealed it in {wax} and handed it to a waiting owl.',
      "An ember pops — here's {owl} now!",
    ],
  },
  archive: {
    variant: 'dust',
    captions: [
      'Between towering shelves, someone slipped a letter into the dark…',
      'Dust, bronze, {wax} pressed into a crest — and one quiet owl took the errand.',
      'A page turns in the hush — here comes {owl}!',
    ],
  },
  dawn: {
    variant: 'dawn',
    captions: [
      'At first light, someone wrote you a letter…',
      'They sealed it in {wax} as the sky turned pink.',
      "The morning glows — here's {owl} now!",
    ],
  },
}

export function themeById(id: ThemeId): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]
}

export function owlById(id: OwlId): OwlMeta {
  return OWLS.find((owl) => owl.id === id) ?? OWLS[0]
}

export function sealById(id: SealId): SealMeta {
  return SEALS.find((seal) => seal.id === id) ?? SEALS[0]
}

export function handwritingById(id: HandwritingId): HandwritingMeta {
  return HANDWRITINGS.find((hw) => hw.id === id) ?? HANDWRITINGS[0]
}

export function envelopeById(id: EnvelopeId): EnvelopeMeta {
  return ENVELOPES.find((env) => env.id === id) ?? ENVELOPES[0]
}

export function musicById(id: MusicId): MusicMeta {
  return MUSICS.find((m) => m.id === id) ?? MUSICS[0]
}

export function themeStyle(theme: Theme, sealId?: SealId): CSSProperties {
  const seal = sealId ? sealById(sealId) : null
  const vars: Record<string, string> = { ...theme.vars }
  if (seal) {
    vars['--wax'] = seal.wax
    vars['--wax-dark'] = seal.waxDark
    vars['--wax-highlight'] = seal.waxHighlight
    vars['--wax-ink'] = seal.waxInk
  }
  return vars as unknown as CSSProperties
}
