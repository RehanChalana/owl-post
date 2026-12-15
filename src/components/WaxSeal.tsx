import { useId } from 'react'
import type { SealId } from '../../shared/constants'
import { sealById } from '../lib/themes'

type Props = {
  seal?: SealId
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZES = {
  sm: 38,
  md: 56,
  lg: 74,
} as const

function Sigil({ seal, stroke }: { seal: SealId; stroke: string }) {
  if (seal === 'snitch') {
    return (
      <g>
        {/* Left & right delicate feather wings */}
        <path d="M32 39 C22 33 14 27 12 22 C18 24 25 28 32 35 Z" />
        <path d="M31 42 C23 39 17 35 14 31 C20 33 26 36 31 39 Z" />
        <path d="M48 39 C58 33 66 27 68 22 C62 24 55 28 48 35 Z" />
        <path d="M49 42 C57 39 63 35 66 31 C60 33 54 36 49 39 Z" />
        {/* Etched golden orb */}
        <circle cx="40" cy="41" r="8.5" />
        <path d="M33 38 Q40 42 47 38 M34 44 Q40 40 46 44" fill="none" stroke={stroke} strokeWidth="1" />
      </g>
    )
  }

  if (seal === 'stag') {
    return (
      <g>
        {/* Antlers */}
        <path
          d="M36 32 L30 22 M33 27 L26 26 M30 22 L27 18 M30 22 L33 18 M44 32 L50 22 M47 27 L54 26 M50 22 L53 18 M50 22 L47 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Stag head & neck */}
        <path d="M40 31 L45 36 L43 44 L47 54 L33 54 L37 44 L35 36 Z" />
        <path d="M35 36 L30 39 L35 41 Z M45 36 L50 39 L45 41 Z" />
        <circle cx="40" cy="23" r="2.2" />
      </g>
    )
  }

  if (seal === 'phoenix') {
    return (
      <g>
        {/* Flame crest */}
        <path d="M40 21 C43 26 42 30 40 33 C38 30 37 26 40 21 Z" />
        {/* Sweeping phoenix wings */}
        <path d="M38 40 C28 36 22 28 21 22 C26 26 32 31 38 35 Z" />
        <path d="M42 40 C52 36 58 28 59 22 C54 26 48 31 42 35 Z" />
        <path d="M37 44 C29 42 24 38 23 33 C28 35 33 38 37 41 Z" />
        <path d="M43 44 C51 42 56 38 57 33 C52 35 47 38 43 41 Z" />
        {/* Body & long tail plumes */}
        <path d="M40 33 L44 41 L40 57 L36 41 Z" />
        <path d="M37 48 L33 55 M43 48 L47 55" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    )
  }

  if (seal === 'hallows') {
    return (
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M40 23 L56 51 H24 Z" />
        <circle cx="40" cy="41.5" r="9.2" />
        <path d="M40 23 V51" />
      </g>
    )
  }

  // Default: 'crest' (Owlery winged star crest)
  return (
    <g>
      <path d="M36 42 C29 39 24 34 22 29 C27 31 32 34 36 38 Z" />
      <path d="M35 45 C29 44 25 41 23 37 C28 38 32 40 35 42 Z" />
      <path d="M44 42 C51 39 56 34 58 29 C53 31 48 34 44 38 Z" />
      <path d="M45 45 C51 44 55 41 57 37 C52 38 48 40 45 42 Z" />
      <path d="M40 24 L42 30 L48 32 L42 34 L40 40 L38 34 L32 32 L38 30 Z" />
      <path d="M40 40 L44 50 L40 55 L36 50 Z" />
    </g>
  )
}

export default function WaxSeal({ seal = 'crest', size = 'md', className = '' }: Props) {
  const uid = useId().replace(/:/g, '')
  const gradId = `wax-grad-${uid}`
  const rimId = `wax-rim-${uid}`
  const px = SIZES[size]
  const meta = sealById(seal)

  return (
    <svg
      viewBox="0 0 80 80"
      width={px}
      height={px}
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor={meta.waxHighlight} />
          <stop offset="52%" stopColor={meta.wax} />
          <stop offset="100%" stopColor={meta.waxDark} />
        </radialGradient>
        <radialGradient id={rimId} cx="65%" cy="72%" r="70%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.3" />
          <stop offset="65%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d="M40 6 C46 5 52 8 56 11 C61 11 66 15 68 20 C73 24 75 30 73 36 C76 41 75 48 71 53 C72 59 68 64 62 67 C58 72 52 74 46 73 C41 76 34 75 29 71 C23 72 17 68 15 62 C10 58 8 52 10 46 C6 41 7 34 11 29 C10 23 14 17 19 15 C23 10 29 7 35 8 Z"
        fill={`url(#${gradId})`}
        stroke={meta.waxDark}
        strokeWidth="1.6"
      />
      <path
        d="M40 6 C46 5 52 8 56 11 C61 11 66 15 68 20 C73 24 75 30 73 36 C76 41 75 48 71 53 C72 59 68 64 62 67 C58 72 52 74 46 73 C41 76 34 75 29 71 C23 72 17 68 15 62 C10 58 8 52 10 46 C6 41 7 34 11 29 C10 23 14 17 19 15 C23 10 29 7 35 8 Z"
        fill={`url(#${rimId})`}
      />

      <path
        d="M22 22 Q32 14 46 16"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.3"
      />

      <circle
        cx="40"
        cy="40"
        r="22.5"
        fill="none"
        stroke={meta.waxDark}
        strokeWidth="2.4"
        opacity="0.72"
      />
      <circle
        cx="40"
        cy="40"
        r="21"
        fill="none"
        stroke={meta.waxInk}
        strokeWidth="1"
        opacity="0.45"
        strokeDasharray="2 3"
      />

      <g
        fill={meta.waxInk}
        color={meta.waxInk}
        stroke={meta.waxDark}
        strokeWidth="0.6"
        opacity="0.94"
      >
        <Sigil seal={seal} stroke={meta.waxDark} />
      </g>
    </svg>
  )
}
