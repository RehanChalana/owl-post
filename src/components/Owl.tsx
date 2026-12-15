import type { ReactNode } from 'react'
import type { OwlId } from '../../shared/constants'

type Props = {
  pose: OwlId
  className?: string
  title?: string
}

const INK = '#2a2118'
const BUFF = '#caa27a'
const BUFF_DARK = '#b3855c'
const BELLY = '#f3e6d0'
const SNOW = '#f1e9da'
const SNOW_SHADE = '#dbcfba'
const GOLD = '#d9a53a'
const BEAK = '#e0a136'
const NAVY = '#2d3e6b'
const NAVY_DARK = '#22305a'
const RED = '#a8292d'
const RED_DARK = '#7d1c21'
const BROWN = '#8a5a34'
const BROWN_DARK = '#62401f'
const LEAF = '#738b4b'
const LEAF_DARK = '#566b37'

function Face({ mood }: { mood: 'open' | 'happy' | 'sleepy' }) {
  return (
    <g>
      {/* Heart-shaped facial disc */}
      <path
        d="M100 47 C88 38 62 40 53 59 C44 79 55 101 77 101 C88 101 96 98 100 92 C104 98 112 101 123 101 C145 101 156 79 147 59 C138 40 112 38 100 47 Z"
        fill={BELLY}
      />
      {/* Blush */}
      <ellipse cx="62" cy="87" rx="7.5" ry="4.8" fill="#e6a58e" opacity="0.75" />
      <ellipse cx="138" cy="87" rx="7.5" ry="4.8" fill="#e6a58e" opacity="0.75" />

      {mood === 'open' && (
        <g>
          <circle cx="75" cy="70" r="14.5" fill="#e8a93c" stroke={INK} strokeWidth="3.5" />
          <circle cx="125" cy="70" r="14.5" fill="#e8a93c" stroke={INK} strokeWidth="3.5" />
          <circle cx="76" cy="71" r="8.5" fill="#20160f" />
          <circle cx="126" cy="71" r="8.5" fill="#20160f" />
          <circle cx="71.5" cy="66" r="3.6" fill="#fff" />
          <circle cx="121.5" cy="66" r="3.6" fill="#fff" />
          <circle cx="79.5" cy="75.5" r="1.6" fill="#fff" opacity="0.85" />
          <circle cx="129.5" cy="75.5" r="1.6" fill="#fff" opacity="0.85" />
        </g>
      )}

      {mood === 'sleepy' && (
        <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M62 70 Q75 80 88 70" />
          <path d="M112 70 Q125 80 138 70" />
        </g>
      )}

      {mood === 'happy' && (
        <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M62 72 Q75 59 88 72" />
          <path d="M112 72 Q125 59 138 72" />
        </g>
      )}

      {mood === 'happy' ? (
        <g>
          <path
            d="M100 80 L90 88 Q100 102 110 88 Z"
            fill={BEAK}
            stroke={INK}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M94 89 Q100 96 106 89 Q100 92 94 89 Z" fill="#5a2420" />
        </g>
      ) : (
        <path
          d="M100 79 L92 88 Q100 96 108 88 Z"
          fill={BEAK}
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      )}
    </g>
  )
}

function Body({
  fill = BUFF,
  tuft = BUFF_DARK,
  children,
}: {
  fill?: string
  tuft?: string
  children?: ReactNode
}) {
  return (
    <g>
      <path d="M58 52 L42 24 L76 36 Z" fill={tuft} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M142 52 L158 24 L124 36 Z" fill={tuft} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path
        d="M100 34 C64 34 42 58 42 92 C42 127 62 162 100 162 C138 162 158 127 158 92 C158 58 136 34 100 34 Z"
        fill={fill}
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="100" cy="120" rx="36" ry="34" fill={BELLY} />
      <g fill="none" stroke="#d9bc94" strokeWidth="2.6" strokeLinecap="round">
        <path d="M88 113 q5 6 10 0 M102 113 q5 6 10 0" />
        <path d="M79 127 q5 6 10 0 M93 129 q5 6 10 0 M107 129 q5 6 10 0 M121 127 q5 6 10 0" />
      </g>
      {children}
    </g>
  )
}

function FoldedWings() {
  return (
    <g fill={BUFF_DARK} stroke={INK} strokeWidth="4" strokeLinejoin="round">
      <path d="M60 84 C40 92 32 124 50 152 C52 134 56 118 68 102 Z" />
      <path d="M140 84 C160 92 168 124 150 152 C148 134 144 118 132 102 Z" />
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M50 112 Q58 108 64 98" />
        <path d="M48 130 Q56 124 62 114" />
        <path d="M150 112 Q142 108 136 98" />
        <path d="M152 130 Q144 124 138 114" />
      </g>
    </g>
  )
}

function RaisedWings({ fill }: { fill: string }) {
  return (
    <g fill={fill} stroke={INK} strokeWidth="4" strokeLinejoin="round">
      <path d="M58 88 C40 84 20 68 12 34 C32 32 54 44 66 64 C72 74 74 82 74 90 Z" />
      <path d="M142 88 C160 84 180 68 188 34 C168 32 146 44 134 64 C128 74 126 82 126 90 Z" />
      <g fill="none" strokeWidth="2.5" strokeLinecap="round">
        <path d="M22 44 Q40 48 52 62" />
        <path d="M34 40 Q48 48 58 64" />
        <path d="M178 44 Q160 48 148 62" />
        <path d="M166 40 Q152 48 142 64" />
      </g>
    </g>
  )
}

function Branch({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'translate(200 0) scale(-1 1)' : undefined}>
      <path d="M28 170 Q92 160 174 167" fill="none" stroke={BROWN_DARK} strokeWidth="9" strokeLinecap="round" />
      <path d="M34 168 Q94 159 168 165" fill="none" stroke="#96683d" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M148 164 Q158 146 176 149 Q168 165 148 164 Z"
        fill={LEAF}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M154 161 Q163 155 171 151" fill="none" stroke={LEAF_DARK} strokeWidth="2" strokeLinecap="round" />
      <g>
        <path d="M166 172 Q178 176 174 186 Q164 183 166 172 Z" fill={LEAF} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M169 175 Q174 178 173 183" fill="none" stroke={LEAF_DARK} strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </g>
  )
}

const TOES = [
  [82, 75, 10],
  [88, 87, 12],
  [94, 97, 10],
  [106, 103, 10],
  [112, 113, 12],
  [118, 125, 10],
] as const

function Feet({ y = 158 }: { y?: number }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[INK, BEAK].map((color, index) => (
        <g key={color} stroke={color} strokeWidth={index === 0 ? 7.5 : 3.2}>
          {TOES.map(([x1, x2, dy]) => (
            <path key={`${x1}-${x2}`} d={`M${x1} ${y} L${x2} ${y + dy}`} />
          ))}
        </g>
      ))}
    </g>
  )
}

function Satchel({ quill = false }: { quill?: boolean }) {
  return (
    <g>
      <path d="M62 84 Q88 108 128 130" fill="none" stroke={BROWN_DARK} strokeWidth="6" strokeLinecap="round" />
      {quill && (
        <g>
          <path d="M142 134 Q154 110 170 88" fill="none" stroke={BROWN_DARK} strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M164 94 Q172 74 184 68 Q182 84 170 98 Z"
            fill={GOLD}
            stroke={INK}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M166 94 Q173 86 179 76" fill="none" stroke={BROWN_DARK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <rect x="124" y="126" width="40" height="30" rx="9" fill={BROWN} stroke={INK} strokeWidth="4" />
      <path
        d="M125 137 Q144 150 163 137 L163 135 L125 135 Z"
        fill="#a26b3e"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="140" y="137" width="9" height="8" rx="2" fill={GOLD} stroke={INK} strokeWidth="2.4" />
      <circle cx="134" cy="128" r="3.4" fill={GOLD} stroke={INK} strokeWidth="2" />
    </g>
  )
}

function PerchedOwl() {
  return (
    <g>
      <Branch />
      <Body>
        <FoldedWings />
        <Satchel />
        <Face mood="open" />
      </Body>
      <Feet y={156} />
    </g>
  )
}

function FlyingOwl() {
  return (
    <g>
      <RaisedWings fill={SNOW} />
      <Body fill={SNOW} tuft={SNOW_SHADE}>
        <Face mood="open" />
      </Body>
      {/* Scarlet and gold scarf */}
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
        <path d="M56 98 C72 110 128 110 144 98 L142 114 C126 128 74 128 58 114 Z" fill={RED} />
        <path d="M58 114 C52 126 42 138 32 148 L44 156 C56 144 68 132 76 122 Z" fill={RED} />
      </g>
      <g fill={GOLD}>
        <path d="M66 106 C80 114 120 114 134 106 L133 111 C119 119 81 119 67 111 Z" />
        <path d="M49 128 L55 136 L64 128 L58 120 Z" />
      </g>
      <g fill="none" stroke={RED_DARK} strokeWidth="2.4" strokeLinecap="round">
        <path d="M42 145 L40 153 M48 147 L46 155 M54 142 L52 150" />
      </g>
      {/* Letter held in talons */}
      <g transform="rotate(-4 100 166)">
        <rect x="70" y="148" width="60" height="40" rx="4" fill={BELLY} stroke={INK} strokeWidth="4" />
        <path d="M72 150 L100 170 L128 150" fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="100" cy="170" r="6.5" fill={RED} stroke={RED_DARK} strokeWidth="2.4" />
      </g>
      <g strokeLinecap="round" fill="none">
        <path d="M82 152 L80 162 M88 153 L88 164 M116 152 L112 162 M118 153 L120 164" stroke={INK} strokeWidth="7" />
        <path d="M82 152 L80 162 M88 153 L88 164 M116 152 L112 162 M118 153 L120 164" stroke={BEAK} strokeWidth="3" />
      </g>
    </g>
  )
}

function SleepyOwl() {
  return (
    <g>
      <Branch flip />
      <Body>
        <FoldedWings />
        <Face mood="sleepy" />
        {/* Spectacles */}
        <g fill="none" stroke={GOLD} strokeWidth="3.2" strokeLinecap="round">
          <circle cx="75" cy="71" r="19" />
          <circle cx="125" cy="71" r="19" />
          <path d="M94 69 Q100 63 106 69" />
          <path d="M56 67 L49 63" />
          <path d="M144 67 L151 63" />
        </g>
        {/* Starry nightcap */}
        <g>
          <path
            d="M58 62 C56 36 76 16 104 18 C128 20 144 36 144 58 C140 62 132 60 128 56 C112 48 86 48 68 64 Z"
            fill={NAVY}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M62 56 C46 50 30 58 26 76 C24 87 34 92 42 86 C36 74 48 62 64 64 Z"
            fill={NAVY}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M62 54 C84 46 116 46 140 54 L140 62 C116 54 84 54 65 62 Z"
            fill="#3b5288"
            stroke={INK}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="83" r="8.5" fill={BELLY} stroke={INK} strokeWidth="3.4" />
        </g>
        {/* Stars on the cap */}
        <g fill={GOLD}>
          <path d="M90 36 L92 42 L98 44 L92 46 L90 52 L88 46 L82 44 L88 42 Z" />
          <path d="M114 32 L115.5 36 L119.5 37.5 L115.5 39 L114 43 L112.5 39 L108.5 37.5 L112.5 36 Z" />
          <path d="M128 46 L129 49 L132 50 L129 51 L128 54 L127 51 L124 50 L127 49 Z" />
          <circle cx="74" cy="46" r="2.2" />
          <circle cx="126" cy="36" r="2.2" />
        </g>
      </Body>
      <Feet y={156} />
    </g>
  )
}

function HappyOwl() {
  return (
    <g>
      <Branch flip />
      <Body>
        <RaisedWings fill={BUFF_DARK} />
        <Satchel quill />
        <Face mood="happy" />
        {/* Crooked wizard hat */}
        <g>
          <path
            d="M62 50 C70 32 82 14 100 10 C112 8 126 12 134 18 C140 22 140 28 134 30 C128 32 122 28 118 24 C126 32 134 40 138 50 Z"
            fill={NAVY}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M66 46 C88 38 114 38 136 46 L137 56 C114 48 88 48 65 56 Z"
            fill={GOLD}
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="96" y="40" width="11" height="10" rx="2" fill={GOLD} stroke={INK} strokeWidth="2.4" />
          <path
            d="M44 50 Q100 38 156 50 Q100 63 44 50 Z"
            fill={NAVY_DARK}
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      </Body>
      <Feet y={156} />
    </g>
  )
}

export default function Owl({ pose, className = '', title }: Props) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`owl-art ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {pose === 'flying' ? (
        <FlyingOwl />
      ) : pose === 'sleepy' ? (
        <SleepyOwl />
      ) : pose === 'happy' ? (
        <HappyOwl />
      ) : (
        <PerchedOwl />
      )}
    </svg>
  )
}
