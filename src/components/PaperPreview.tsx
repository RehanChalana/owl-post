import type { SealId } from '../../shared/constants'
import type { Theme } from '../lib/themes'
import { themeStyle } from '../lib/themes'
import { CornerFlourish, LetterCrest } from './Ornaments'

type Props = {
  theme: Theme
  seal?: SealId
  className?: string
}

export default function PaperPreview({ theme, seal, className = '' }: Props) {
  return (
    <span
      className={`paper-preview ${className}`}
      data-paper={theme.id}
      style={seal ? themeStyle(theme, seal) : themeStyle(theme)}
      aria-hidden="true"
    >
      <span className="paper-preview-frame">
        <CornerFlourish
          position="tl"
          ornament={theme.ornament}
          className="paper-preview-corner is-tl"
        />
        <CornerFlourish
          position="br"
          ornament={theme.ornament}
          className="paper-preview-corner is-br"
        />
      </span>
      <LetterCrest ornament={theme.ornament} className="paper-preview-crest" />
      {seal ? <span className="paper-preview-wax" /> : null}
    </span>
  )
}
