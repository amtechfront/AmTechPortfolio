import { rnd } from '../../lib/aleatorio'
import { CONTORNO } from '../../lib/estilo'
import { Brilhinho, Forma } from '../Desenho'

const FAIXAS = [
  { y: 120, h: 70, cor: '#4a2e1c' },
  { y: 250, h: 100, cor: '#5a3a24' },
  { y: 410, h: 60, cor: '#3a2415' },
  { y: 540, h: 110, cor: '#4f3220' },
  { y: 720, h: 80, cor: '#3a2415' },
  { y: 860, h: 90, cor: '#5a3a24' },
]

const PEDRAS = Array.from({ length: 10 }, (_, i) => ({
  x: 3 + rnd(i) * 92,
  y: 8 + rnd(i + 20) * 88,
  rx: 6 + rnd(i + 40) * 12,
  ry: 4 + rnd(i + 60) * 7,
}))

function grama() {
  let d = 'M0 16'
  for (let i = 0; i < 120; i++) {
    const x = i * 10
    d += ` L${x + 3} ${16 - 4 - rnd(i) * 10} L${x + 6} 16`
  }
  return d + ' L1200 16 V32 H0Z'
}

function Amonite() {
  const pontos = Array.from({ length: 60 }, (_, i) => {
    const a = i * 0.28
    const r = 3 + i * 0.55
    return `${(40 + r * Math.cos(a)).toFixed(1)} ${(40 + r * Math.sin(a)).toFixed(1)}`
  })
  return (
    <svg viewBox="0 0 80 80" width="84" height="84" className="absolute opacity-60" style={{ left: '4%', top: '64%' }}>
      <circle cx="40" cy="40" r="37" fill="#7a5532" stroke={CONTORNO} strokeWidth="4" />
      <path d={`M${pontos.join('L')}`} fill="none" stroke="#f0dcb0" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}

function Osso() {
  return (
    <svg viewBox="0 0 80 60" width="110" height="82" className="absolute opacity-80" style={{ left: '82%', top: '40%', rotate: '-24deg' }}>
      <path d="M14 30H66" stroke={CONTORNO} strokeWidth="17" strokeLinecap="round" />
      {[
        [12, 23],
        [12, 37],
        [68, 23],
        [68, 37],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#e8dcc0" stroke={CONTORNO} strokeWidth="3.5" />
      ))}
      <path d="M14 30H66" stroke="#e8dcc0" strokeWidth="9" strokeLinecap="round" />
    </svg>
  )
}

function Peixe() {
  return (
    <svg viewBox="0 0 120 50" width="150" height="62" className="absolute opacity-80" style={{ left: '12%', top: '90%' }}>
      <g strokeLinecap="round" fill="none">
        <g stroke={CONTORNO} strokeWidth="8">
          <path d="M20 25H100M100 25L116 12M100 25L116 38" />
        </g>
        <g stroke="#f0dcb0" strokeWidth="3.5">
          <path d="M20 25H100" />
          <path d="M32 25L28 12M44 25L40 10M56 25L52 10M68 25L64 12M80 25L76 14M32 25L28 38M44 25L40 40M56 25L52 40M68 25L64 38M80 25L76 36" />
          <path d="M100 25L116 12M100 25L116 38" />
        </g>
      </g>
      <circle cx="14" cy="25" r="11" fill="#7a5532" stroke={CONTORNO} strokeWidth="4" />
      <circle cx="11" cy="22" r="2.5" fill="#fff" />
    </svg>
  )
}

/** Baú do tesouro enterrado, com brilhos dourados. */
function Bau() {
  return (
    <div className="absolute" style={{ left: '79%', top: '84%' }}>
      <svg viewBox="0 0 120 100" width="130" height="108" className="overflow-visible">
        <Forma>
          <rect x="14" y="44" width="92" height="46" rx="6" fill="#8a5a34" />
          <path d="M14 48V36a46 28 0 0 1 92 0V48Z" fill="#a66a3a" />
          <rect x="14" y="44" width="92" height="9" fill="#ffd23f" />
          <rect x="50" y="42" width="20" height="22" rx="4" fill="#ffd23f" />
          <rect x="24" y="30" width="9" height="60" fill="#ffd23f" strokeWidth="0" opacity="0" />
        </Forma>
        <circle cx="60" cy="54" r="3.5" fill={CONTORNO} />
        <path d="M24 56V86M96 56V86" stroke="#ffd23f" strokeWidth="6" strokeLinecap="round" />
        <path d="M22 24A40 22 0 0 1 48 14" stroke="#fff" strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />
        <Brilhinho x={4} y={20} s={1.4} cor="#ffd23f" dur={2.2} ini={0} />
        <Brilhinho x={114} y={30} s={1.1} cor="#fff" dur={3} ini={1} />
        <Brilhinho x={60} y={0} s={1.2} cor="#ffd23f" dur={2.6} ini={2} />
      </svg>
    </div>
  )
}

function Minhoca() {
  const a = 'M6 20C20 4 32 36 48 20S76 4 92 20'
  const b = 'M6 20C20 36 32 4 48 20S76 36 92 20'
  return (
    <svg viewBox="0 0 100 40" width="110" height="44" className="absolute opacity-90" style={{ left: '40%', top: '84%' }}>
      <path d={a} fill="none" stroke={CONTORNO} strokeWidth="14" strokeLinecap="round">
        <animate attributeName="d" values={`${a};${b};${a}`} dur="3s" repeatCount="indefinite" />
      </path>
      <path d={a} fill="none" stroke="#ff9ec7" strokeWidth="8" strokeLinecap="round">
        <animate attributeName="d" values={`${a};${b};${a}`} dur="3s" repeatCount="indefinite" />
      </path>
      <circle cx="92" cy="20" r="3" fill={CONTORNO} />
    </svg>
  )
}

function Gema({ x, y, cor }: { x: string; y: string; cor: string }) {
  return (
    <svg viewBox="0 0 50 50" width="46" height="46" className="absolute" style={{ left: x, top: y }}>
      <Forma>
        <path d="M25 6L44 22L25 46L6 22Z" fill={cor} />
      </Forma>
      <path d="M6 22H44M25 6L18 22L25 46L32 22Z" stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <Brilhinho x={40} y={8} s={0.9} cor="#fff" dur={2.4} ini={0} />
    </svg>
  )
}

/** Camada do solo: grama, terra em camadas, pedras, fósseis, baú e minhoca. */
export default function FundoSolo() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1200 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-60">
        {FAIXAS.map((f) => (
          <path
            key={f.y}
            d={`M0 ${f.y}Q150 ${f.y - 24} 300 ${f.y}T600 ${f.y}T900 ${f.y}T1200 ${f.y}V${f.y + f.h}Q1050 ${f.y + f.h + 22} 900 ${f.y + f.h}T600 ${f.y + f.h}T300 ${f.y + f.h}T0 ${f.y + f.h}Z`}
            fill={f.cor}
          />
        ))}
      </svg>
      <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="absolute left-0 top-0 h-8 w-full">
        <path d={grama()} fill="#2f8f4e" />
        <rect y="16" width="1200" height="16" fill="#2a1a10" opacity=".0" />
      </svg>
      {PEDRAS.map((p, i) => (
        <svg key={i} viewBox="0 0 40 30" className="absolute opacity-80" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.rx * 4, height: p.ry * 4 }}>
          <ellipse cx="20" cy="15" rx="18" ry="12" fill="#8a6a48" stroke={CONTORNO} strokeWidth="3" />
        </svg>
      ))}
      <Amonite />
      <Osso />
      <Peixe />
      <Bau />
      <Minhoca />
      <Gema x="55%" y="86%" cor="#2de2e6" />
      <Gema x="3%" y="50%" cor="#ff2e88" />
      <Gema x="90%" y="16%" cor="#ffd23f" />
    </div>
  )
}
