import type { ThemeId } from '../../shared/constants'
import { themeById, themeStyle } from '../lib/themes'

type Props = {
  message: string
  senderName?: string | null
  theme: ThemeId
  compact?: boolean
}

export default function Letter({ message, senderName, theme, compact }: Props) {
  return (
    <article className={`letter ${compact ? 'letter-compact' : ''}`} style={themeStyle(themeById(theme))}>
      <div className="letter-ornament" aria-hidden="true">
        ✦
      </div>
      <p className="letter-body">{message}</p>
      {senderName ? <p className="letter-from">— {senderName}</p> : null}
    </article>
  )
}
