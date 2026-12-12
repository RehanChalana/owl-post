import type { OwlId } from '../../shared/constants'
import Owl from './Owl'

export type EnvelopePhase = 'closed' | 'opening' | 'open'

type Props = {
  owl: OwlId
  phase: EnvelopePhase
  className?: string
}

export default function Envelope({ owl, phase, className = '' }: Props) {
  return (
    <div
      className={`envelope ${phase !== 'closed' ? 'is-open' : ''} ${
        phase === 'opening' ? 'is-opening' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <div className="envelope-owl">
        <Owl pose={phase === 'opening' ? 'flying' : owl} />
      </div>
      <div className="envelope-body">
        <div className="envelope-letter" />
        <div className="envelope-flap" />
        <div className="envelope-seal">✦</div>
      </div>
    </div>
  )
}
