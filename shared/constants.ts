export const LIMITS = {
  message: 1000,
  name: 50,
  createsPerHour: 5,
  ttlDays: 30,
} as const

export const NOTE_ID_LENGTH = 8
export const NOTE_ID_PATTERN = /^[0-9A-Za-z]{8}$/

export const THEME_IDS = ['midnight', 'parchment', 'snowfall', 'hearth'] as const
export const OWL_IDS = ['perched', 'flying', 'sleepy', 'happy'] as const

export type ThemeId = (typeof THEME_IDS)[number]
export type OwlId = (typeof OWL_IDS)[number]
