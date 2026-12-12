import type { OwlId, ThemeId } from './constants'

export type NoteInput = {
  message: string
  senderName?: string
  recipientName?: string
  theme: ThemeId
  owl: OwlId
}

export type Note = NoteInput & {
  id: string
  senderName: string | null
  recipientName: string | null
  createdAt: string
  expiresAt: string
}
