import type { OwlId } from '../../shared/constants'

type Props = {
  pose: OwlId
  className?: string
  title?: string
}

export default function Owl({ pose, className, title }: Props) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      {...(title
        ? { role: 'img' as const, 'aria-label': title }
        : { 'aria-hidden': true as const, focusable: false as const })}
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="60" cy="112" rx="30" ry="4" fill="var(--owl-shadow, rgba(0,0,0,.25))" />

      {pose === 'perched' && (
        <path
          d="M20 106 Q60 99 100 106"
          fill="none"
          stroke="var(--owl-dark, #2a2118)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}

      {pose === 'flying' ? (
        <>
          <path
            d="M32 58 Q8 44 6 22 Q28 32 40 50 Z"
            fill="var(--owl, #caa27a)"
            stroke="var(--owl-dark, #2a2118)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M88 58 Q112 44 114 22 Q92 32 80 50 Z"
            fill="var(--owl, #caa27a)"
            stroke="var(--owl-dark, #2a2118)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M12 62 h20 M8 70 h16 M92 62 h20 M96 70 h16" stroke="var(--owl-dark, #2a2118)" strokeWidth="2" strokeLinecap="round" opacity=".35" />
        </>
      ) : (
        <>
          <path
            d="M30 56 Q20 78 34 94 Q41 80 41 61 Z"
            fill="var(--owl, #caa27a)"
            stroke="var(--owl-dark, #2a2118)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M90 56 Q100 78 86 94 Q79 80 79 61 Z"
            fill="var(--owl, #caa27a)"
            stroke="var(--owl-dark, #2a2118)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </>
      )}

      <path
        d="M38 42 L31 21 L49 34 Z"
        fill="var(--owl, #caa27a)"
        stroke="var(--owl-dark, #2a2118)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M82 42 L89 21 L71 34 Z"
        fill="var(--owl, #caa27a)"
        stroke="var(--owl-dark, #2a2118)"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <path
        d="M60 27 C42 27 30 42 30 64 C30 88 44 103 60 103 C76 103 90 88 90 64 C90 42 78 27 60 27 Z"
        fill="var(--owl, #caa27a)"
        stroke="var(--owl-dark, #2a2118)"
        strokeWidth="3"
      />

      <ellipse cx="60" cy="78" rx="19" ry="20" fill="var(--owl-belly, #f3e6d0)" opacity=".92" />

      {pose === 'sleepy' ? (
        <>
          <path d="M38 61 Q48 67 58 61" fill="none" stroke="var(--owl-dark, #2a2118)" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 61 Q72 67 82 61" fill="none" stroke="var(--owl-dark, #2a2118)" strokeWidth="3" strokeLinecap="round" />
          <text x="94" y="36" fill="var(--owl-dark, #2a2118)" fontFamily="cursive" fontSize="15">z</text>
        </>
      ) : pose === 'happy' ? (
        <>
          <path d="M38 62 Q48 52 58 62" fill="none" stroke="var(--owl-dark, #2a2118)" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 62 Q72 52 82 62" fill="none" stroke="var(--owl-dark, #2a2118)" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="48" cy="60" r="11" fill="#fdfbf4" stroke="var(--owl-dark, #2a2118)" strokeWidth="1.5" />
          <circle cx="72" cy="60" r="11" fill="#fdfbf4" stroke="var(--owl-dark, #2a2118)" strokeWidth="1.5" />
          <circle cx="49" cy="61" r="5.5" fill="var(--owl-dark, #2a2118)" />
          <circle cx="71" cy="61" r="5.5" fill="var(--owl-dark, #2a2118)" />
          <circle cx="51" cy="59" r="1.6" fill="#fff" />
          <circle cx="73" cy="59" r="1.6" fill="#fff" />
        </>
      )}

      {pose === 'happy' ? (
        <ellipse
          cx="60"
          cy="74"
          rx="5.5"
          ry="4.5"
          fill="var(--accent, #c9a227)"
          stroke="var(--owl-dark, #2a2118)"
          strokeWidth="2"
        />
      ) : (
        <path
          d="M60 66 L53 75 L67 75 Z"
          fill="var(--accent, #c9a227)"
          stroke="var(--owl-dark, #2a2118)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {pose === 'perched' && (
        <path
          d="M50 100 l-6 7 m6 -7 v8 m6 -8 l6 7"
          fill="none"
          stroke="var(--owl-dark, #2a2118)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}
