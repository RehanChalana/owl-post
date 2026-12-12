import type { CSSProperties } from 'react'
import type { OwlId, ThemeId } from '../../shared/constants'

export type Theme = {
  id: ThemeId
  name: string
  description: string
  vars: Record<string, string>
}

export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight Post',
    description: 'Ink-black skies and a gold seal.',
    vars: {
      '--bg': '#0b1026',
      '--bg-2': '#141c3a',
      '--bg-ink': '#f6ecd8',
      '--bg-muted': '#a9a28f',
      '--paper': '#f6ecd8',
      '--paper-line': '#d8c9a6',
      '--ink': '#2a2118',
      '--muted': '#6b5c48',
      '--accent': '#c9a227',
      '--on-accent': '#0b1026',
      '--error-text': '#ffd7d7',
      '--error-fill': 'rgba(224, 82, 82, 0.14)',
      '--error-line': 'rgba(224, 82, 82, 0.55)',
      '--envelope': '#1e2a52',
      '--envelope-dark': '#2f3f73',
      '--owl': '#caa27a',
      '--owl-dark': '#2a2118',
      '--owl-belly': '#f3e6d0',
      '--owl-shadow': 'rgba(0, 0, 0, 0.28)',
      '--font-letter': '"IM Fell English", "Iowan Old Style", Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'parchment',
    name: 'Parchment',
    description: 'Warm paper and a worn desk.',
    vars: {
      '--bg': '#e6d9c0',
      '--bg-2': '#efe6d4',
      '--bg-ink': '#3b2f24',
      '--bg-muted': '#6b5840',
      '--paper': '#fff8ea',
      '--paper-line': '#ddc9a3',
      '--ink': '#3b2f24',
      '--muted': '#7a6a56',
      '--accent': '#9a6b3f',
      '--on-accent': '#ffffff',
      '--error-text': '#7a1f1f',
      '--error-fill': 'rgba(180, 60, 50, 0.12)',
      '--error-line': 'rgba(150, 45, 40, 0.45)',
      '--envelope': '#c9a97a',
      '--envelope-dark': '#b08e5c',
      '--owl': '#b08968',
      '--owl-dark': '#3b2f24',
      '--owl-belly': '#f6ead6',
      '--owl-shadow': 'rgba(59, 47, 36, 0.22)',
      '--font-letter': '"IM Fell English", Georgia, "Times New Roman", serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'snowfall',
    name: 'Snowfall',
    description: 'Quiet blue light and fresh snow.',
    vars: {
      '--bg': '#dfe9f3',
      '--bg-2': '#eef4f9',
      '--bg-ink': '#243447',
      '--bg-muted': '#46586c',
      '--paper': '#fdfefe',
      '--paper-line': '#c9d8e6',
      '--ink': '#243447',
      '--muted': '#5c7186',
      '--accent': '#6b8fb5',
      '--on-accent': '#16222e',
      '--error-text': '#7a1f1f',
      '--error-fill': 'rgba(180, 60, 50, 0.12)',
      '--error-line': 'rgba(150, 45, 40, 0.45)',
      '--envelope': '#b9cde0',
      '--envelope-dark': '#96b2cc',
      '--owl': '#e8eef4',
      '--owl-dark': '#243447',
      '--owl-belly': '#ffffff',
      '--owl-shadow': 'rgba(36, 52, 71, 0.18)',
      '--font-letter': '"IM Fell English", Optima, Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
  {
    id: 'hearth',
    name: 'Hearth',
    description: 'Firelight, amber wax, late evening.',
    vars: {
      '--bg': '#2a1a17',
      '--bg-2': '#3a2621',
      '--bg-ink': '#f7e7d3',
      '--bg-muted': '#c2a58c',
      '--paper': '#f7e7d3',
      '--paper-line': '#dcc3a4',
      '--ink': '#33221c',
      '--muted': '#7b5c48',
      '--accent': '#d97742',
      '--on-accent': '#2a1a17',
      '--error-text': '#ffb3ab',
      '--error-fill': 'rgba(224, 82, 82, 0.18)',
      '--error-line': 'rgba(224, 82, 82, 0.5)',
      '--envelope': '#6b3a2e',
      '--envelope-dark': '#85503f',
      '--owl': '#caa27a',
      '--owl-dark': '#33221c',
      '--owl-belly': '#f3e0c8',
      '--owl-shadow': 'rgba(0, 0, 0, 0.3)',
      '--font-letter': '"IM Fell English", Baskerville, Georgia, serif',
      '--font-sign': '"Caveat", cursive',
      '--font-ui': 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    },
  },
]

export const OWLS: { id: OwlId; name: string }[] = [
  { id: 'perched', name: 'Perched' },
  { id: 'flying', name: 'In flight' },
  { id: 'sleepy', name: 'Sleepy' },
  { id: 'happy', name: 'Chirpy' },
]

export function themeById(id: ThemeId): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]
}

export function themeStyle(theme: Theme): CSSProperties {
  return theme.vars as unknown as CSSProperties
}
