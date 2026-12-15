import { useId } from 'react'

export function CornerFlourish({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br'
  className?: string
}) {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: '',
    tr: 'translate(40 0) scale(-1 1)',
    bl: 'translate(0 40) scale(1 -1)',
    br: 'translate(40 40) scale(-1 -1)',
  }

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={transforms[position]} fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M4 28 V8 Q4 4 8 4 H28" strokeWidth="1.4" />
        <path d="M8 21 V11 Q8 8 11 8 H21" strokeWidth="0.9" opacity="0.65" />
        <path d="M4 16 Q10 16 12 10 Q16 10 16 4" strokeWidth="1.1" opacity="0.85" />
        <circle cx="11" cy="11" r="1.4" fill="currentColor" stroke="none" />
        <path d="M29 4 L31 2.2 L33 4 L31 5.8 Z" fill="currentColor" stroke="none" opacity="0.7" />
        <path d="M4 29 L2.2 31 L4 33 L5.8 31 Z" fill="currentColor" stroke="none" opacity="0.7" />
      </g>
    </svg>
  )
}

export function LetterCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 34"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Left ornamental rule */}
        <path d="M12 17 H64" strokeWidth="1" opacity="0.5" />
        <path d="M52 17 Q58 11 64 17 Q58 23 52 17" strokeWidth="1" opacity="0.65" />
        {/* Right ornamental rule */}
        <path d="M116 17 H168" strokeWidth="1" opacity="0.5" />
        <path d="M128 17 Q122 11 116 17 Q122 23 128 17" strokeWidth="1" opacity="0.65" />
        {/* Winged star crest */}
        <path d="M84 18 C77 15 71 11 68 6 C74 8 80 12 84 15 Z" fill="currentColor" opacity="0.82" />
        <path d="M83 21 C77 20 72 17 70 13 C75 14 79 16 83 18 Z" fill="currentColor" opacity="0.65" />
        <path d="M96 18 C103 15 109 11 112 6 C106 8 100 12 96 15 Z" fill="currentColor" opacity="0.82" />
        <path d="M97 21 C103 20 108 17 110 13 C105 14 101 16 97 18 Z" fill="currentColor" opacity="0.65" />
        {/* Center star */}
        <path
          d="M90 6 L92.3 14.2 L100 16.5 L92.3 18.8 L90 27 L87.7 18.8 L80 16.5 L87.7 14.2 Z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  )
}

export function OwlPostmark({
  className = '',
  label = 'OWLERY POST',
}: {
  className?: string
  label?: string
}) {
  const uid = useId().replace(/:/g, '')
  const topArcId = `postmark-top-${uid}`
  const botArcId = `postmark-bot-${uid}`

  return (
    <svg
      viewBox="0 0 110 110"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <path id={topArcId} d="M 17 55 A 38 38 0 0 1 93 55" />
        <path id={botArcId} d="M 91 58 A 36 36 0 0 1 19 58" />
      </defs>
      <g fill="none" stroke="currentColor" opacity="0.72">
        <circle cx="55" cy="55" r="48" strokeWidth="1.6" strokeDasharray="4 2" />
        <circle cx="55" cy="55" r="43" strokeWidth="1.1" />
        <circle cx="55" cy="55" r="24" strokeWidth="1.1" />
        {/* Wavy postal cancellation lines */}
        <path d="M2 46 Q10 42 18 46 Q26 50 34 46" strokeWidth="1.2" opacity="0.55" />
        <path d="M2 55 Q10 51 18 55 Q26 59 34 55" strokeWidth="1.2" opacity="0.55" />
        <path d="M2 64 Q10 60 18 64 Q26 68 34 64" strokeWidth="1.2" opacity="0.55" />
      </g>
      <text
        fill="currentColor"
        fontSize="8.2"
        fontWeight="700"
        letterSpacing="2.2"
        fontFamily="Cinzel, Georgia, serif"
        opacity="0.82"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {label}
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="7.4"
        fontWeight="600"
        letterSpacing="2"
        fontFamily="Cinzel, Georgia, serif"
        opacity="0.75"
      >
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          ✦ BY OWL ✦
        </textPath>
      </text>
      {/* Mini winged crest center */}
      <g fill="currentColor" opacity="0.8">
        <path d="M55 41 L57 50 L66 52 L57 54 L55 63 L53 54 L44 52 L53 50 Z" />
        <path d="M47 56 C42 54 39 51 37 47 C41 49 44 51 47 54 Z" />
        <path d="M63 56 C68 54 71 51 73 47 C69 49 66 51 63 54 Z" />
      </g>
    </svg>
  )
}

export function QuillInkwell({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '')
  const featherGrad = `quill-feather-${uid}`
  const bottleGrad = `ink-bottle-${uid}`

  return (
    <svg
      viewBox="0 0 110 110"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={featherGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbf2dc" />
          <stop offset="55%" style={{ stopColor: 'var(--owl, #caa27a)' }} />
          <stop offset="100%" style={{ stopColor: 'var(--accent, #d4a838)' }} />
        </linearGradient>
        <linearGradient id={bottleGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: 'var(--ink-emerald, #1c5d41)' }} stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0d2a1e" />
        </linearGradient>
      </defs>

      {/* Subtle sparkle */}
      <path
        d="M22 24 L24 29 L29 31 L24 33 L22 38 L20 33 L15 31 L20 29 Z"
        style={{ fill: 'var(--accent, #d4a838)' }}
        opacity="0.85"
      />
      <circle cx="88" cy="20" r="2" style={{ fill: 'var(--accent, #d4a838)' }} opacity="0.65" />

      {/* Feather quill */}
      <g>
        <path
          d="M84 12 C62 18 46 36 40 58 C46 56 54 53 60 47 L56 45 L64 41 C74 33 82 22 84 12 Z"
          fill={`url(#${featherGrad})`}
          stroke="var(--owl-dark, #261d15)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Quill shaft */}
        <path
          d="M83 13 C64 32 50 51 42 68"
          fill="none"
          stroke="#fdf5e2"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 68 L39 75"
          fill="none"
          stroke="var(--accent, #d4a838)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Faceted glass inkwell */}
      <g>
        {/* Brass collar */}
        <rect
          x="29"
          y="56"
          width="22"
          height="7"
          rx="2"
          style={{ fill: 'var(--accent, #d4a838)' }}
          stroke="var(--owl-dark, #261d15)"
          strokeWidth="1.8"
        />
        {/* Glass body */}
        <path
          d="M26 63 H54 L61 78 V94 Q61 98 57 98 H23 Q19 98 19 94 V78 Z"
          fill={`url(#${bottleGrad})`}
          stroke="var(--owl-dark, #261d15)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Glass facet highlight */}
        <path d="M25 69 L23 89" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.28" />
        {/* Parchment bottle label */}
        <rect
          x="28"
          y="76"
          width="24"
          height="13"
          rx="2"
          fill="#f6ecd6"
          stroke="var(--owl-dark, #261d15)"
          strokeWidth="1.2"
        />
        <path d="M33 81 H47 M35 85 H45" stroke="#1c5d41" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  )
}
