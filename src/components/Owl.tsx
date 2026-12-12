import type { OwlId } from '../../shared/constants'

type Props = {
  pose: OwlId
  className?: string
  title?: string
}

const ink = 'var(--owl-dark, #2a2118)'
const owl = 'var(--owl, #caa27a)'
const belly = 'var(--owl-belly, #f3e6d0)'
const accent = 'var(--accent, #c9a227)'

function Defs() {
  return (
    <defs>
      <radialGradient id="owl-body" cx="50%" cy="32%" r="80%">
        <stop offset="0%" style={{ stopColor: belly }} stopOpacity="0.55" />
        <stop offset="42%" style={{ stopColor: owl }} />
        <stop offset="100%" style={{ stopColor: ink }} stopOpacity="0.38" />
      </radialGradient>
      <radialGradient id="owl-iris" cx="42%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#f2b24a" />
        <stop offset="55%" stopColor="#c47a1d" />
        <stop offset="100%" stopColor="#7c4a10" />
      </radialGradient>
      <linearGradient id="owl-wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" style={{ stopColor: owl }} />
        <stop offset="100%" style={{ stopColor: ink }} stopOpacity="0.45" />
      </linearGradient>
      <pattern id="owl-scallop" width="17" height="13" patternUnits="userSpaceOnUse">
        <path
          d="M0 11 Q8.5 2 17 11"
          fill="none"
          style={{ stroke: ink }}
          strokeWidth="1.6"
          opacity="0.32"
        />
      </pattern>
      <pattern id="owl-barring" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 6 Q6 2 12 6" fill="none" style={{ stroke: ink }} strokeWidth="1.4" opacity="0.28" />
      </pattern>
    </defs>
  )
}

function OpenEye({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="14" fill="url(#owl-iris)" stroke={ink} strokeWidth="2" />
      <circle cx={cx} cy={cy + 1} r="6.5" fill="#17100a" />
      <circle cx={cx - 3.5} cy={cy - 4} r="3" fill="#fff" />
      <circle cx={cx + 3.5} cy={cy + 3.5} r="1.5" fill="#fff" opacity="0.85" />
      <path
        d={`M${cx - 15} ${cy - 6} Q${cx} ${cy - 18} ${cx + 15} ${cy - 6}`}
        fill="none"
        stroke={ink}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M${cx - 12} ${cy - 11} l-3 -4 M${cx} ${cy - 14} l0 -5 M${cx + 12} ${cy - 11} l3 -4`}
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

function ClosedEye({ cx, cy, happy = false }: { cx: number; cy: number; happy?: boolean }) {
  return (
    <g stroke={ink} strokeLinecap="round" fill="none">
      {happy ? (
        <path d={`M${cx - 13} ${cy + 3} Q${cx} ${cy - 12} ${cx + 13} ${cy + 3}`} strokeWidth="4" />
      ) : (
        <>
          <path d={`M${cx - 13} ${cy - 3} Q${cx} ${cy + 8} ${cx + 13} ${cy - 3}`} strokeWidth="4" />
          <path
            d={`M${cx - 9} ${cy + 3} l-2 5 M${cx} ${cy + 6} l0 6 M${cx + 9} ${cy + 3} l2 5`}
            strokeWidth="2"
          />
        </>
      )}
    </g>
  )
}

function Beak({ open = false, small = false }: { open?: boolean; small?: boolean }) {
  if (open) {
    return (
      <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="120" cy="121" rx="10" ry="8" fill="#5a2c1c" />
        <ellipse cx="120" cy="125" rx="5.5" ry="3.5" fill="#d9776b" />
        <path d="M110 117 L130 117" fill="none" strokeWidth="2.5" />
      </g>
    )
  }
  return (
    <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
      <path d={small ? 'M120 108 L112 118 Q120 122 128 118 Z' : 'M120 104 L107 118 Q120 126 133 118 Z'} fill="#c9862f" />
      {!small && <path d="M113 121 L120 132 L127 121 Z" fill="#a86a24" />}
    </g>
  )
}

function FaceDisc() {
  return (
    <g fill={belly} opacity="0.95">
      <circle cx="97" cy="94" r="31" />
      <circle cx="143" cy="94" r="31" />
      <path d="M97 66 Q120 82 143 66 L143 94 Q120 108 97 94 Z" opacity="0.6" />
    </g>
  )
}

function EarTuft({ side }: { side: 'left' | 'right' }) {
  const transform = side === 'right' ? 'translate(240 0) scale(-1 1)' : undefined
  return (
    <g transform={transform}>
      <path d="M76 64 L56 24 L98 46 Z" fill="url(#owl-wing)" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M80 56 L66 34 L90 48 Z" fill={belly} opacity="0.75" />
      <path d="M78 54 L68 36 M86 52 L78 40" stroke={ink} strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
    </g>
  )
}

function WingSide({ raised = false }: { raised?: boolean }) {
  return (
    <g>
      <path
        d={
          raised
            ? 'M68 122 C42 104 28 72 36 42 C58 64 72 96 74 124 Z'
            : 'M64 108 C46 134 48 172 66 198 C76 176 78 138 72 114 Z'
        }
        fill="url(#owl-wing)"
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d={
          raised
            ? 'M56 104 C46 86 44 68 48 52 M64 112 C58 94 56 76 60 60'
            : 'M58 136 C54 156 56 176 62 190 M66 128 C62 150 64 172 68 188'
        }
        fill="none"
        stroke={ink}
        strokeWidth="1.8"
        opacity="0.35"
        strokeLinecap="round"
      />
    </g>
  )
}

function ScrollLetter({ x, y, rotate = -14 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="-19" y="-9" width="38" height="18" rx="9" fill="#f3e6d0" stroke={ink} strokeWidth="2" />
      <ellipse cx="-19" cy="0" rx="5" ry="9" fill="#e8d5b5" stroke={ink} strokeWidth="1.6" />
      <path d="M-19 -4 Q-15 0 -19 4" fill="none" stroke={ink} strokeWidth="1.4" opacity="0.6" />
      <path d="M-2 -9 L-2 9" stroke="#b13a3a" strokeWidth="4" />
      <circle cx="-2" cy="10" r="3" fill="#b13a3a" stroke={ink} strokeWidth="1.2" />
    </g>
  )
}

function Satchel() {
  return (
    <g>
      <path d="M76 118 L152 188" stroke="#6b3f22" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
      <ScrollLetter x={150} y={150} rotate={-24} />
      <rect x="136" y="160" width="46" height="38" rx="9" fill="#7a4a2b" stroke={ink} strokeWidth="2.5" />
      <path d="M136 170 Q159 184 182 170 L182 160 L136 160 Z" fill="#8f5a34" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <path d="M136 176 Q159 189 182 176" fill="none" stroke={ink} strokeWidth="1.6" opacity="0.5" />
      <rect x="152" y="172" width="14" height="11" rx="2" fill="none" stroke={accent} strokeWidth="2.5" />
      <path d="M144 186 L152 180 M174 186 L166 180" stroke={ink} strokeWidth="1.6" opacity="0.4" />
    </g>
  )
}

function Leaf({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M0 0 Q14 -10 28 0 Q14 10 0 0 Z" fill="#71824c" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M2 0 L25 0" stroke={ink} strokeWidth="1.2" opacity="0.55" />
    </g>
  )
}

function FrontBody({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <path
        d="M120 46 C82 46 60 84 60 130 C60 180 85 214 120 214 C155 214 180 180 180 130 C180 84 158 46 120 46 Z"
        fill="url(#owl-body)"
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="120" cy="160" rx="39" ry="50" fill={belly} opacity="0.95" />
      <ellipse cx="120" cy="160" rx="39" ry="50" fill="url(#owl-scallop)" />
      <path
        d="M84 132 L98 146 L112 132 L126 146 L140 132 L154 146"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        opacity="0.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {children}
    </g>
  )
}

function Perched() {
  return (
    <g>
      <ellipse cx="120" cy="226" rx="66" ry="8" fill="var(--owl-shadow, rgba(0,0,0,.25))" />
      <path d="M14 208 Q120 190 226 208" fill="none" stroke="#5b4028" strokeWidth="11" strokeLinecap="round" />
      <path d="M30 204 Q120 190 210 204" fill="none" stroke="#77562f" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <Leaf x={22} y={196} rotate={-24} />
      <Leaf x={196} y={192} rotate={18} />
      <Leaf x={208} y={206} rotate={52} />
      <WingSide />
      <g transform="translate(240 0) scale(-1 1)">
        <WingSide />
      </g>
      <FrontBody>
        <Satchel />
        <EarTuft side="left" />
        <EarTuft side="right" />
        <FaceDisc />
        <OpenEye cx={96} cy={94} />
        <OpenEye cx={144} cy={94} />
        <Beak />
        <path d="M88 196 q6 14 14 4 M100 200 q6 12 14 2 M126 198 q6 12 14 -2 M140 196 q6 12 14 -4" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      </FrontBody>
    </g>
  )
}

function Sleepy() {
  return (
    <g>
      <ellipse cx="120" cy="226" rx="60" ry="8" fill="var(--owl-shadow, rgba(0,0,0,.25))" />
      <path d="M36 212 Q120 198 204 212" fill="none" stroke="#5b4028" strokeWidth="10" strokeLinecap="round" />
      <WingSide />
      <g transform="translate(240 0) scale(-1 1)">
        <WingSide />
      </g>
      <FrontBody>
        <ScrollLetter x={62} y={176} rotate={18} />
        <path d="M84 52 C88 18 124 2 158 14 C138 24 136 34 142 54 C128 42 100 42 84 52 Z" fill="#7d94b8" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M96 40 C108 26 128 20 144 24 M106 48 C116 36 132 30 146 32" fill="none" stroke="#e8eef4" strokeWidth="4" opacity="0.85" strokeLinecap="round" />
        <circle cx="158" cy="14" r="10" fill="#e8eef4" stroke={ink} strokeWidth="2" />
        <FaceDisc />
        <ClosedEye cx={96} cy={96} />
        <ClosedEye cx={144} cy={96} />
        <Beak small />
        <text x="178" y="72" fill={ink} fontFamily="cursive" fontSize="24" opacity="0.8">z</text>
        <text x="196" y="52" fill={ink} fontFamily="cursive" fontSize="18" opacity="0.65">z</text>
      </FrontBody>
    </g>
  )
}

function Happy() {
  return (
    <g>
      <ellipse cx="120" cy="226" rx="60" ry="8" fill="var(--owl-shadow, rgba(0,0,0,.25))" />
      <path d="M44 210 Q120 196 196 210" fill="none" stroke="#5b4028" strokeWidth="10" strokeLinecap="round" />
      <WingSide raised />
      <g transform="translate(240 0) scale(-1 1)">
        <WingSide raised />
      </g>
      <FrontBody>
        <Satchel />
        <EarTuft side="left" />
        <EarTuft side="right" />
        <FaceDisc />
        <ellipse cx="76" cy="116" rx="10" ry="6.5" fill="#e07856" opacity="0.55" />
        <ellipse cx="164" cy="116" rx="10" ry="6.5" fill="#e07856" opacity="0.55" />
        <ClosedEye cx={96} cy={94} happy />
        <ClosedEye cx={144} cy={94} happy />
        <Beak open />
        <path d="M40 36 L43 45 L52 48 L43 51 L40 60 L37 51 L28 48 L37 45 Z" fill={accent} stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M198 30 L200 37 L207 39 L200 41 L198 48 L196 41 L189 39 L196 37 Z" fill={accent} stroke={ink} strokeWidth="1.2" strokeLinejoin="round" />
      </FrontBody>
    </g>
  )
}

function Flying() {
  return (
    <g>
      <ellipse cx="120" cy="228" rx="70" ry="8" fill="var(--owl-shadow, rgba(0,0,0,.25))" />
      <g>
        <path
          d="M112 100 C72 58 32 40 6 56 C24 72 28 84 20 96 C38 96 46 104 42 120 C64 116 78 126 84 142 C94 126 104 112 112 100 Z"
          fill="url(#owl-wing)"
          stroke={ink}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M104 104 C76 78 48 64 26 68 M98 118 C74 104 52 96 34 100" fill="none" stroke={ink} strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
      </g>
      <g transform="translate(240 0) scale(-1 1)">
        <path
          d="M112 100 C72 58 32 40 6 56 C24 72 28 84 20 96 C38 96 46 104 42 120 C64 116 78 126 84 142 C94 126 104 112 112 100 Z"
          fill="url(#owl-wing)"
          stroke={ink}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M104 104 C76 78 48 64 26 68 M98 118 C74 104 52 96 34 100" fill="none" stroke={ink} strokeWidth="1.8" opacity="0.35" strokeLinecap="round" />
      </g>
      <g fill="url(#owl-wing)" stroke={ink} strokeWidth="2" strokeLinejoin="round">
        <path d="M104 168 L88 202 L108 204 L114 176 Z" />
        <path d="M120 172 L116 208 L132 206 L128 172 Z" />
        <path d="M136 168 L152 202 L132 204 L126 176 Z" />
      </g>
      <path
        d="M120 52 C92 52 74 82 74 118 C74 154 94 182 120 182 C146 182 166 154 166 118 C166 82 148 52 120 52 Z"
        fill="url(#owl-body)"
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="120" cy="140" rx="30" ry="36" fill={belly} opacity="0.95" />
      <ellipse cx="120" cy="140" rx="30" ry="36" fill="url(#owl-scallop)" />
      <path d="M150 104 C178 94 204 102 218 88 L214 120 C196 128 168 124 148 120 Z" fill="#b13a3a" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M186 100 L190 118 M200 98 L202 116" stroke="#e8a09a" strokeWidth="3" strokeLinecap="round" />
      <path d="M84 106 Q120 122 156 106" fill="none" stroke="#b13a3a" strokeWidth="11" strokeLinecap="round" />
      <EarTuft side="left" />
      <EarTuft side="right" />
      <FaceDisc />
      <OpenEye cx={96} cy={94} />
      <OpenEye cx={144} cy={94} />
      <Beak />
      <g transform="translate(120 196) rotate(-6)">
        <rect x="-36" y="-15" width="72" height="32" rx="5" fill="#f3e6d0" stroke={ink} strokeWidth="2.5" />
        <path d="M-36 -15 L0 8 L36 -15" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="0" cy="4" r="9" fill="#b13a3a" stroke="#7a2424" strokeWidth="2" />
        <path d="M0 -1 L1.8 2.6 L5.5 2.8 L2.6 5 L3.6 8.6 L0 6.4 L-3.6 8.6 L-2.6 5 L-5.5 2.8 L-1.8 2.6 Z" fill="#f3e6d0" />
      </g>
      <path d="M104 178 q-4 12 4 16 M112 182 q-2 10 6 12 M136 178 q4 12 -4 16 M128 182 q2 10 -6 12" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  )
}

export default function Owl({ pose, className, title }: Props) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      {...(title
        ? { role: 'img' as const, 'aria-label': title }
        : { 'aria-hidden': true as const, focusable: false as const })}
      xmlns="http://www.w3.org/2000/svg"
    >
      <Defs />
      {pose === 'perched' && <Perched />}
      {pose === 'flying' && <Flying />}
      {pose === 'sleepy' && <Sleepy />}
      {pose === 'happy' && <Happy />}
    </svg>
  )
}
