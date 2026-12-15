import type {
  EnvelopeId,
  HandwritingId,
  MusicId,
  OwlId,
  SealId,
  ThemeId,
} from './constants.js'

export type NoteInput = {
  message: string
  senderName?: string
  recipientName?: string
  theme: ThemeId
  owl: OwlId
  seal?: SealId
  handwriting?: HandwritingId
  envelope?: EnvelopeId
  music?: MusicId
}

export type Note = NoteInput & {
  id: string
  senderName: string | null
  recipientName: string | null
  seal: SealId
  handwriting: HandwritingId
  envelope: EnvelopeId
  music: MusicId
  createdAt: string
  expiresAt: string
}
