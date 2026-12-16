import type {
  EnvelopeId,
  HandwritingId,
  MusicId,
  OrnamentId,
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
  ornament?: OrnamentId
}

export type Note = NoteInput & {
  id: string
  senderName: string | null
  recipientName: string | null
  seal: SealId
  handwriting: HandwritingId
  envelope: EnvelopeId
  music: MusicId
  ornament: OrnamentId
  createdAt: string
  expiresAt: string
}
