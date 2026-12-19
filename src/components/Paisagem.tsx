import { CicloDiaNoite } from '../lib/ciclo'
import { paradas } from '../lib/gradiente'
import Astronauta from './Astronauta'
import DiscoVoador from './DiscoVoador'
import Estrada from './Estrada'

const CEU_NOITE = ['#160b2e', '#2a1154', '#4a1a6e', '#7a2a80', '#b8407a', '#e0667a']
const CEU_DIA = ['#3a3aa0', '#4f6fd0', '#6fa8e8', '#a8d4f2', '#ffd9bd']
const LISTRAS = [
  [236, 3],
  [250, 5],
  [265, 7],
  [282, 9],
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

      <path
        d="M0 300V210L110 150L210 250L300 190L440 300ZM760 300L890 185L980 250L1090 140L1200 220V300Z"
        fill="#160b2e"
        stroke="#2de2e6"
        strokeWidth="3"
      >
        <CicloDiaNoite attr="fill" dia="#5b4fc4" noite="#160b2e" />
      </path>

      <DiscoVoador />
      <Estrada />
      <Astronauta />
    </svg>
  )
}
