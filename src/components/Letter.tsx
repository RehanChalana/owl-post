import type { CSSProperties } from 'react'
import type { HandwritingId, ThemeId } from '../../shared/constants'
import { handwritingById, themeById, themeStyle } from '../lib/themes'
import { CornerFlourish, LetterCrest, OwlPostmark } from './Ornaments'

type Props = {
  message: string
  senderName?: string | null
  recipientName?: string | null
  theme: ThemeId
  handwriting?: HandwritingId | null
  compact?: boolean
}

export default function Letter({
  message,
  senderName,
  recipientName,
  theme,
  handwriting = 'quill',
  compact,
}: Props) {
  const themeMeta = themeById(theme)
  const ornament = themeMeta.ornament
  const hw = handwriting ? handwritingById(handwriting) : null
  const bodyStyle: CSSProperties = hw
    ? {
        fontFamily: hw.fontFamily,
        ...(hw.fontStyle ? { fontStyle: hw.fontStyle } : {}),
        ...(hw.inkColor ? { color: hw.inkColor } : {}),
        ...(hw.sizeScale
          ? {
              fontSize: `calc(clamp(1.06rem, 2.4vw, 1.24rem) * ${hw.sizeScale})`,
            }
          : {}),
      }
    : {}

  return (
    <article
      className={`letter ${compact ? 'letter-compact' : ''}`}
      data-paper={theme}
      style={themeStyle(themeMeta)}
    >
      <div className="letter-frame" aria-hidden="true">
        <CornerFlourish position="tl" ornament={ornament} className="letter-corner is-tl" />
        <CornerFlourish position="tr" ornament={ornament} className="letter-corner is-tr" />
        <CornerFlourish position="bl" ornament={ornament} className="letter-corner is-bl" />
        <CornerFlourish position="br" ornament={ornament} className="letter-corner is-br" />
      </div>

      <div className="letter-inner">
        <div className="letter-ornament" aria-hidden="true">
          <LetterCrest ornament={ornament} className="letter-crest" />
        </div>

        {recipientName ? <p className="letter-to">To {recipientName},</p> : null}

        <p className="letter-body" style={bodyStyle}>
          {message}
        </p>

        <div className="letter-footer">
          {!compact ? <OwlPostmark className="letter-postmark" label="BY OWL POST" /> : <span />}
          {senderName ? <p className="letter-from">— {senderName}</p> : null}
        </div>
      </div>
    </article>
  )
}
