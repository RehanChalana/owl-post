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
  quote?: string | null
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
  quote,
  className = '',
  onOpen,
  compact = false,
}: Props) {
  const sealSize = compact ? 'sm' : 'md'

  return (
    <div
      className={`envelope envelope-${envelope} ${phase !== 'closed' ? 'is-open' : ''} ${
        phase === 'opening' ? 'is-opening' : ''
      } ${onOpen ? 'is-interactive' : ''} ${className}`}
      aria-hidden="true"
      onClick={onOpen}
    >
      <div className="envelope-owl">
        <Owl pose={owl} />
      </div>

      {quote ? <p className="envelope-quote">{quote}</p> : null}

      {!compact && (
        <div className="envelope-sparkles">
          <span className="sparkle sparkle-1">✦</span>
          <span className="sparkle sparkle-2">✦</span>
          <span className="sparkle sparkle-3">✦</span>
          <span className="sparkle sparkle-4">✦</span>
          <span className="sparkle sparkle-5">✦</span>
          <span className="sparkle sparkle-6">✦</span>
        </div>
      )}

      <div className="envelope-body">
        <div className="envelope-lining" />
        <div className="envelope-letter">
          <span className="envelope-letter-crest">✦</span>
          <span className="envelope-letter-line" />
          <span className="envelope-letter-line is-short" />
          <span className="envelope-letter-line" />
          <span className="envelope-letter-sheen" />
        </div>
        <div className="envelope-pocket" />
        {envelope === 'royal' || envelope === 'gift' ? <div className="envelope-ribbon" /> : null}
        {envelope === 'gift' ? (
          <svg
            className="envelope-bow"
            viewBox="0 0 72 38"
            aria-hidden="true"
            focusable="false"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g fill="none" stroke="#8a621f" strokeWidth="1.4" strokeLinejoin="round">
              <path d="M36 18 C24 4 6 4 7 16 C8 24 24 24 36 18 Z" fill="#e6c265" />
              <path d="M36 18 C48 4 66 4 65 16 C64 24 48 24 36 18 Z" fill="#e6c265" />
              <path
                d="M36 18 C28 26 24 32 20 35 C25 32 31 28 35 24 Z"
                fill="#d4a83f"
              />
              <path
                d="M36 18 C44 26 48 32 52 35 C47 32 41 28 37 24 Z"
                fill="#d4a83f"
              />
              <path
                d="M36 13 C40 13 43 16 43 19 C43 22 40 25 36 25 C32 25 29 22 29 19 C29 16 32 13 36 13 Z"
                fill="#f3d783"
              />
              <path
                d="M16 11 C22 9 28 12 32 17 M56 11 C50 9 44 12 40 17"
                stroke="#f7e5aa"
                strokeWidth="1.1"
                opacity="0.7"
              />
            </g>
          </svg>
        ) : null}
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
            {phase === 'opening' ? (
              <>
                <span className="seal-half is-left">
                  <WaxSeal seal={seal} size={sealSize} />
                </span>
                <span className="seal-half is-right">
                  <WaxSeal seal={seal} size={sealSize} />
                </span>
              </>
            ) : (
              <WaxSeal seal={seal} size={sealSize} />
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}
