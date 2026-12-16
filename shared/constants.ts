export const LIMITS = {
  message: 1000,
  name: 50,
  createsPerHour: 5,
  ttlDays: 30,
} as const

export const NOTE_ID_LENGTH = 8
export const NOTE_ID_PATTERN = /^[0-9A-Za-z]{8}$/

export const THEME_IDS = ['midnight', 'parchment', 'snowfall', 'hearth', 'archive', 'dawn'] as const
export const OWL_IDS = ['perched', 'flying', 'sleepy', 'happy'] as const
export const SEAL_IDS = [
  'crest',
  'snitch',
  'stag',
  'phoenix',
  'hallows',
  'owl',
  'feather',
  'key',
  'hourglass',
] as const
export const HANDWRITING_IDS = [
  'quill',
  'emerald',
  'calligraphy',
  'cursive',
  'memo',
  'scholar',
  'scribble',
  'abbey',
] as const
export const ENVELOPE_IDS = [
  'parchment',
  'velvet',
  'howler',
  'royal',
  'kraft',
  'forest',
  'gift',
  'lilac',
] as const
export const MUSIC_IDS = ['celesta', 'hearth', 'owlery', 'feast', 'overture', 'lullaby', 'none'] as const
export const ORNAMENT_IDS = ['winged', 'celestial', 'ivy', 'gothic'] as const

export type ThemeId = (typeof THEME_IDS)[number]
export type OwlId = (typeof OWL_IDS)[number]
export type SealId = (typeof SEAL_IDS)[number]
export type HandwritingId = (typeof HANDWRITING_IDS)[number]
export type EnvelopeId = (typeof ENVELOPE_IDS)[number]
export type MusicId = (typeof MUSIC_IDS)[number]
export type OrnamentId = (typeof ORNAMENT_IDS)[number]

export const NOTE_DEFAULTS = {
  theme: 'midnight' as ThemeId,
  owl: 'perched' as OwlId,
  seal: 'crest' as SealId,
  handwriting: 'quill' as HandwritingId,
  envelope: 'parchment' as EnvelopeId,
  music: 'celesta' as MusicId,
  ornament: 'winged' as OrnamentId,
}
