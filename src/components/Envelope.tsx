import type { EnvelopeId, OwlId, SealId } from '../../shared/constants'
import { OwlPostmark } from './Ornaments'
import Owl from './Owl'
import WaxSeal from './WaxSeal'

export type EnvelopePhase = 'closed' | 'opening' | 'open'

type Props = {
  owl: OwlId
  phase: EnvelopePhase
  seal?: SealId | null
  envelope?: EnvelopeId
  recipientName?: string | null
  className?: string
  onOpen?: () => void
  compact?: boolean
}

export default function Envelope({
  owl,
  phase,
  seal = 'crest',
  envelope = 'parchment',
  recipientName,
  className = '',
  onOpen,
  compact = false,
}: Props) {
  return (
    <div
      className={`envelope envelope-${envelope} ${phase !== 'closed' ? 'is-open' : ''} ${
        phase === 'opening' ? 'is-opening' : ''
      } ${onOpen ? 'is-interactive' : ''} ${className}`}
      aria-hidden="true"
      onClick={onOpen}
    >
      <div className="envelope-owl">
        <Owl pose={phase === 'opening' ? 'flying' : owl} />
      </div>

      {!compact && (
        <div className="envelope-sparkles">
          <span className="sparkle sparkle-1">✦</span>
          <span className="sparkle sparkle-2">✦</span>
          <span className="sparkle sparkle-3">✦</span>
        </div>
      )}

      <div className="envelope-body">
        <div className="envelope-lining" />
        <div className="envelope-letter">
          <span className="envelope-letter-crest">✦</span>
          <span className="envelope-letter-line" />
          <span className="envelope-letter-line is-short" />
          <span className="envelope-letter-line" />
        </div>
        <div className="envelope-pocket" />
        {envelope === 'royal' || envelope === 'gift' ? <div className="envelope-ribbon" /> : null}
        {envelope === 'gift' ? <div className="envelope-bow" /> : null}
        {envelope === 'kraft' ? <div className="envelope-twine" /> : null}
        <div className="envelope-face">
          <OwlPostmark
            className="envelope-postmark"
            label={envelope === 'howler' ? 'HOWLER POST' : 'OWLERY POST'}
          />
          <p className="envelope-address">
            {recipientName?.trim()
              ? `To ${recipientName.trim()}`
              : envelope === 'howler'
                ? 'Urgent Howler!'
                : 'By Owl Post'}
          </p>
        </div>
        <div className="envelope-flap" />
        {seal ? (
          <div className="envelope-seal">
            <WaxSeal seal={seal} size={compact ? 'sm' : 'md'} />
          </div>
        ) : null}
      </div>
    </div>
  )
}
