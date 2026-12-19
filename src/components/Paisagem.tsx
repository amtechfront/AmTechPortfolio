import { CicloDiaNoite } from '../lib/ciclo'
import { paradas } from '../lib/gradiente'
import DiscoVoador from './DiscoVoador'
import Mar from './Mar'

const CEU_NOITE = ['#160b2e', '#2a1154', '#4a1a6e', '#7a2a80', '#b8407a', '#e0667a']
const CEU_DIA = ['#3a3aa0', '#4f6fd0', '#6fa8e8', '#a8d4f2', '#ffd9bd']
const LISTRAS = [
  [236, 3],
  [250, 5],
  [265, 7],
  [282, 9],
]
const NUVENS = [
  { y: 150, e: 1, dur: 90, ini: -10 },
  { y: 190, e: 0.7, dur: 120, ini: -60 },
  { y: 120, e: 1.3, dur: 150, ini: -100 },
]
const ESTRELAS = Array.from({ length: 40 }, (_, i) => ({
  cx: (i * 197) % 1200,
  cy: ((i * 83) % 200) + 10,
  r: 1 + (i % 3),
  dur: 2 + (i % 3),
  inicio: i % 5,
}))

function Degrade({ id, cores }: { id: string; cores: string[] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {paradas(cores).map((p) => (
        <stop key={p.offset} offset={p.offset} stopColor={p.cor} />
      ))}
    </linearGradient>
  )
}

/** Pôr do sol retrô com ciclo de dia e noite, estrada e personagens. */
export default function Paisagem() {
  const mascara = 'linear-gradient(transparent,#0002 12%,#0006 28%,#000a 48%,#000 70%)'
  return (
    <svg
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="block h-[clamp(260px,38vw,460px)] w-full"
      style={{ WebkitMaskImage: mascara, maskImage: mascara }}
    >
      <defs>
        <Degrade id="ceu" cores={CEU_NOITE} />
        <Degrade id="dia" cores={CEU_DIA} />
        <linearGradient id="sol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="1" stopColor="#ff2e88" />
        </linearGradient>
        <pattern id="malha" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0H26M0 0V26" stroke="#2de2e6" strokeOpacity=".3" strokeWidth="1.2" />
        </pattern>
        <mask id="listras">
          <rect x="420" y="40" width="360" height="270" fill="#fff" />
          {LISTRAS.map(([y, h]) => (
            <rect key={y} x="420" y={y} width="360" height={h} fill="#000" />
          ))}
        </mask>
      </defs>

      <rect width="1200" height="300" fill="url(#ceu)" />
      {ESTRELAS.map((e) => (
        <circle key={`${e.cx}-${e.cy}`} cx={e.cx} cy={e.cy} r={e.r} fill="#fff">
          <animate
            attributeName="opacity"
            values="1;.2;1"
            dur={`${e.dur}s`}
            begin={`-${e.inicio}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      <rect width="1200" height="300" fill="url(#dia)">
        <CicloDiaNoite attr="opacity" dia="1" noite="0" />
      </rect>

      {/* Sol */}
      <circle cx="600" cy="210" r="160" fill="url(#sol)" mask="url(#listras)">
        <CicloDiaNoite attr="cy" dia="210" noite="480" />
      </circle>

      {/* Lua */}
      <g opacity="0">
        <CicloDiaNoite attr="opacity" dia="0" noite="1" />
        <circle cx="600" cy="420" r="60" fill="#f4f0ff">
          <CicloDiaNoite attr="cy" dia="420" noite="150" />
        </circle>
      </g>

      {/* Nuvens (só de dia) */}
      <g opacity=".9">
        <CicloDiaNoite attr="opacity" dia=".9" noite="0" />
        {NUVENS.map((n) => (
          <g key={n.y}>
            <animateTransform attributeName="transform" type="translate" values={`-200 ${n.y};1400 ${n.y}`} dur={`${n.dur}s`} begin={`${n.ini}s`} repeatCount="indefinite" />
            <g transform={`scale(${n.e})`} fill="#fff" opacity=".85">
              <ellipse rx="50" ry="16" />
              <ellipse cx="-30" cy="6" rx="30" ry="12" />
              <ellipse cx="34" cy="6" rx="32" ry="12" />
            </g>
          </g>
        ))}
      </g>

      {/* Cadeia de montanhas ao fundo */}
      <path
        d="M0 300V240L90 190L190 250L300 205L420 270L520 300ZM680 300L790 215L900 265L1010 190L1120 250L1200 215V300Z"
        fill="#3a2a7a"
        opacity=".85"
        stroke="#2de2e6"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <CicloDiaNoite attr="fill" dia="#8a7ae0" noite="#3a2a7a" />
      </path>
      {/* Montanhas da frente, com malha neon */}
      <path
        d="M0 300V210L110 150L210 250L300 190L440 300ZM760 300L890 185L980 250L1090 140L1200 220V300Z"
        fill="#160b2e"
        stroke="#2de2e6"
        strokeWidth="3.5"
        strokeLinejoin="round"
      >
        <CicloDiaNoite attr="fill" dia="#5b4fc4" noite="#160b2e" />
      </path>
      <path
        d="M0 300V210L110 150L210 250L300 190L440 300ZM760 300L890 185L980 250L1090 140L1200 220V300Z"
        fill="url(#malha)"
      />
      <path d="M110 150L96 172L110 166L124 176ZM1090 140L1076 164L1090 158L1104 168Z" fill="#fff" opacity=".85" />


      <DiscoVoador />
      <Mar />
    </svg>
  )
}
