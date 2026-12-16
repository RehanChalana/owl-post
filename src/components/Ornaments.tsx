import { useId } from 'react'
import type { OrnamentId } from '../../shared/constants'

export function CornerFlourish({
  position,
  ornament = 'winged',
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br'
  ornament?: OrnamentId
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
        {ornament === 'celestial' ? (
          <>
            <path d="M4 33 V7 Q4 5 6 5 H33" strokeWidth="1.1" opacity="0.5" />
            <path d="M8 25 Q8 8 25 8" strokeWidth="1" strokeDasharray="1.5 3" opacity="0.62" />
            <path
              d="M13 10 A8 8 0 1 0 22 21 A6.2 6.2 0 1 1 13 10 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.9"
            />
            <path
              d="M28 4 L29.5 8.2 L33.7 9.7 L29.5 11.2 L28 15.4 L26.5 11.2 L22.3 9.7 L26.5 8.2 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.85"
            />
            <path
              d="M18 22 L18.9 24.4 L21.3 25.3 L18.9 26.2 L18 28.6 L17.1 26.2 L14.7 25.3 L17.1 24.4 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.55"
            />
            <circle cx="9" cy="24" r="1.1" fill="currentColor" stroke="none" opacity="0.6" />
            <circle cx="31" cy="22" r="0.9" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="24" cy="31" r="1.2" fill="currentColor" stroke="none" opacity="0.65" />
            <circle cx="20" cy="9" r="0.8" fill="currentColor" stroke="none" opacity="0.5" />
          </>
        ) : ornament === 'ivy' ? (
          <>
            <path d="M5 32 V9 Q5 5 9 5 H32" strokeWidth="1.3" opacity="0.75" />
            <path d="M9 22 C14 18 15 14 14 9" strokeWidth="1" opacity="0.8" />
            <path d="M22 9 C18 14 14 15 9 14" strokeWidth="1" opacity="0.8" />
            <path
              d="M10 28 C14 24 19 25 21 28 C18 31 13 31 10 28 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.7"
            />
            <path
              d="M28 10 C24 14 25 19 28 21 C31 18 31 13 28 10 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.7"
            />
            <path
              d="M13 8 C16 3 22 2 26 4 C23 8 18 9 13 8 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.82"
            />
            <path
              d="M8 15 C3 18 2 24 4 28 C8 25 9 20 8 15 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.82"
            />
            <circle cx="20" cy="22" r="1.4" fill="currentColor" stroke="none" opacity="0.65" />
            <circle cx="16" cy="16" r="1" fill="currentColor" stroke="none" opacity="0.55" />
          </>
        ) : ornament === 'gothic' ? (
          <>
            <path d="M5 33 V12 L12 5 H33" strokeWidth="1.4" opacity="0.8" />
            <path d="M9 24 V15 L15 9 H24" strokeWidth="1" opacity="0.7" />
            <path
              d="M12 5 L16.5 9.5 L12 14 L7.5 9.5 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.82"
            />
            <path
              d="M24 5 L26.5 7.5 L24 10 L21.5 7.5 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.65"
            />
            <path
              d="M5 24 L7.5 26.5 L5 29 L2.5 26.5 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.65"
            />
            <path
              d="M30 18 L32 20 L30 22 L28 20 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.5"
            />
          </>
        ) : ornament === 'frost' ? (
          <>
            <path d="M5 33 V7 Q5 5 7 5 H33" strokeWidth="1.2" opacity="0.55" />
            <path
              d="M11 3 L12.5 8.5 L18 10 L12.5 11.5 L11 17 L9.5 11.5 L4 10 L9.5 8.5 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.86"
            />
            <path
              d="M25 6 L28 11 L25 16 L22 11 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.62"
            />
            <path
              d="M6 25 L11 22 L16 25 L11 28 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.62"
            />
            <path
              d="M23 22 L26 25 L23 28 L20 25 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.48"
            />
            <circle cx="30" cy="15" r="1" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="16" cy="31" r="1" fill="currentColor" stroke="none" opacity="0.5" />
          </>
        ) : ornament === 'sunrise' ? (
          <>
            <path d="M5 33 V7 Q5 5 7 5 H33" strokeWidth="1.1" opacity="0.5" />
            <path d="M7 24 A17 17 0 0 1 24 7" strokeWidth="1.3" opacity="0.75" />
            <path d="M7 16 A9 9 0 0 1 16 7" strokeWidth="1" opacity="0.6" />
            <circle cx="11" cy="11" r="4.6" fill="currentColor" stroke="none" opacity="0.82" />
            <path
              d="M22 4 L23.2 7.3 L26.5 8.5 L23.2 9.7 L22 13 L20.8 9.7 L17.5 8.5 L20.8 7.3 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.7"
            />
            <path
              d="M4 21 L7.3 22.2 L8.5 25.5 L9.7 22.2 L13 21 L9.7 19.8 L8.5 16.5 L7.3 19.8 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.58"
            />
            <circle cx="29" cy="22" r="1" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="21" cy="29" r="1.1" fill="currentColor" stroke="none" opacity="0.55" />
          </>
        ) : (
          <>
            <path d="M4 28 V8 Q4 4 8 4 H28" strokeWidth="1.4" />
            <path d="M8 21 V11 Q8 8 11 8 H21" strokeWidth="0.9" opacity="0.65" />
            <path d="M4 16 Q10 16 12 10 Q16 10 16 4" strokeWidth="1.1" opacity="0.85" />
            <circle cx="11" cy="11" r="1.4" fill="currentColor" stroke="none" />
            <path
              d="M29 4 L31 2.2 L33 4 L31 5.8 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.7"
            />
            <path
              d="M4 29 L2.2 31 L4 33 L5.8 31 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.7"
            />
          </>
        )}
      </g>
    </svg>
  )
}

export function LetterCrest({
  ornament = 'winged',
  className = '',
}: {
  ornament?: OrnamentId
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 180 34"
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {ornament === 'celestial' ? (
          <>
            <path d="M12 17 H64" strokeWidth="1" strokeDasharray="1 4" opacity="0.55" />
            <path d="M116 17 H168" strokeWidth="1" strokeDasharray="1 4" opacity="0.55" />
            <circle cx="70" cy="17" r="1.4" fill="currentColor" stroke="none" opacity="0.7" />
            <circle cx="110" cy="17" r="1.4" fill="currentColor" stroke="none" opacity="0.7" />
            <path
              d="M91 4 A12.5 12.5 0 1 0 100 25 A10 10 0 1 1 91 4 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.86"
            />
            <path
              d="M103 9 L104.7 13.3 L109 15 L104.7 16.7 L103 21 L101.3 16.7 L97 15 L101.3 13.3 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.86"
            />
            <circle cx="82" cy="26" r="1" fill="currentColor" stroke="none" opacity="0.6" />
            <circle cx="75" cy="12" r="0.9" fill="currentColor" stroke="none" opacity="0.5" />
          </>
        ) : ornament === 'ivy' ? (
          <>
            <path d="M8 17 H58" strokeWidth="1" opacity="0.5" />
            <path d="M122 17 H172" strokeWidth="1" opacity="0.5" />
            <path
              d="M62 17 C66 12 72 12 74 17 C72 22 66 22 62 17 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.65"
            />
            <path
              d="M118 17 C114 12 108 12 106 17 C108 22 114 22 118 17 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.65"
            />
            <path
              d="M90 2 C96 8 96 15 90 20 C84 15 84 8 90 2 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.85"
            />
            <path
              d="M90 20 C81 13 71 14 66 19 C73 24 82 24 90 20 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.78"
            />
            <path
              d="M90 20 C99 13 109 14 114 19 C107 24 98 24 90 20 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.78"
            />
            <path
              d="M90 20 C85 25 80 28 79 32 C85 31 89 27 90 20 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.72"
            />
            <path
              d="M90 20 C95 25 100 28 101 32 C95 31 91 27 90 20 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.72"
            />
            <circle cx="90" cy="20" r="2" fill="currentColor" stroke="none" opacity="0.9" />
            <circle cx="80" cy="17" r="1" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="100" cy="17" r="1" fill="currentColor" stroke="none" opacity="0.55" />
          </>
        ) : ornament === 'gothic' ? (
          <>
            <path d="M8 17 H64 M116 17 H172" strokeWidth="1" opacity="0.5" />
            <path
              d="M55 14 L58 17 L55 20 L52 17 Z M125 14 L128 17 L125 20 L122 17 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.65"
            />
            <path
              d="M90 3 L99 17 L90 31 L81 17 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.85"
            />
            <path d="M90 9 L95 17 L90 25 L85 17 Z" strokeWidth="1.1" opacity="0.8" />
            <path d="M90 3 V31" strokeWidth="0.8" opacity="0.55" />
            <path d="M70 17 H78 M102 17 H110" strokeWidth="1.3" opacity="0.65" />
          </>
        ) : ornament === 'frost' ? (
          <>
            <path d="M8 17 H64 M116 17 H172" strokeWidth="1" opacity="0.5" />
            <path
              d="M64 17 L70 13 L76 17 L70 21 Z M104 17 L110 13 L116 17 L110 21 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.55"
            />
            <path
              d="M90 3 V31 M77 8 L103 26 M103 8 L77 26"
              strokeWidth="1.25"
              opacity="0.75"
            />
            <path
              d="M84 15 L90 17 L96 15 M84 19 L90 17 L96 19 M86 7 L90 11 L94 7 M86 27 L90 23 L94 27"
              strokeWidth="1.1"
              opacity="0.65"
            />
            <circle cx="90" cy="17" r="2.3" fill="currentColor" stroke="none" opacity="0.9" />
          </>
        ) : ornament === 'sunrise' ? (
          <>
            <path d="M8 21 H58 M122 21 H172" strokeWidth="1" opacity="0.5" />
            <path
              d="M74 21 A16 16 0 0 1 106 21 Z"
              fill="currentColor"
              stroke="none"
              opacity="0.82"
            />
            <path
              d="M90 2 V7 M70 8 L74 12 M110 8 L106 12 M63 15 H68 M117 15 H112"
              strokeWidth="1.5"
              opacity="0.7"
            />
            <path d="M66 21 H114" strokeWidth="1.1" opacity="0.55" />
            <circle cx="60" cy="15" r="1" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="120" cy="15" r="1" fill="currentColor" stroke="none" opacity="0.55" />
          </>
        ) : (
          <>
            {/* Left ornamental rule */}
            <path d="M12 17 H64" strokeWidth="1" opacity="0.5" />
            <path d="M52 17 Q58 11 64 17 Q58 23 52 17" strokeWidth="1" opacity="0.65" />
            {/* Right ornamental rule */}
            <path d="M116 17 H168" strokeWidth="1" opacity="0.5" />
            <path d="M128 17 Q122 11 116 17 Q122 23 128 17" strokeWidth="1" opacity="0.65" />
            {/* Winged star crest */}
            <path
              d="M84 18 C77 15 71 11 68 6 C74 8 80 12 84 15 Z"
              fill="currentColor"
              opacity="0.82"
            />
            <path
              d="M83 21 C77 20 72 17 70 13 C75 14 79 16 83 18 Z"
              fill="currentColor"
              opacity="0.65"
            />
            <path
              d="M96 18 C103 15 109 11 112 6 C106 8 100 12 96 15 Z"
              fill="currentColor"
              opacity="0.82"
            />
            <path
              d="M97 21 C103 20 108 17 110 13 C105 14 101 16 97 18 Z"
              fill="currentColor"
              opacity="0.65"
            />
            {/* Center star */}
            <path
              d="M90 6 L92.3 14.2 L100 16.5 L92.3 18.8 L90 27 L87.7 18.8 L80 16.5 L87.7 14.2 Z"
              fill="currentColor"
              stroke="none"
            />
          </>
        )}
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
