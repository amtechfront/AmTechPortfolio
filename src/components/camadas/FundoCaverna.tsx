import { rnd } from '../../lib/aleatorio'
import { CONTORNO } from '../../lib/estilo'
import { Brilhinho } from '../Desenho'

function Pontas({ cima }: { cima: boolean }) {
  const itens = Array.from({ length: 20 }, (_, i) => ({
    x: i * 62 + rnd(i + (cima ? 0 : 50)) * 30,
    w: 34 + rnd(i + 9) * 36,
    h: 40 + rnd(i + 3) * (cima ? 100 : 70),
    d: (rnd(i + 17) - 0.5) * 8,
  }))
  return (
    <svg
      viewBox="0 0 1200 150"
      preserveAspectRatio="none"
      className={`absolute left-0 h-[120px] w-full ${cima ? 'top-0' : 'bottom-0 -scale-y-100'}`}
    >
      {itens.map((p, i) => (
        <path key={i} d={`M${p.x - p.w / 2} 0L${p.x + p.d} ${p.h}L${p.x + p.w / 2} 0Z`} fill="#2d2260" stroke={CONTORNO} strokeWidth="3" strokeLinejoin="round" />
      ))}
    </svg>
  )
}

function Cristais({ lado, cor, base }: { lado: 'esq' | 'dir'; cor: string; base: string }) {
  return (
    <svg
      viewBox="0 0 140 180"
      width="150"
      height="193"
      className={`absolute bottom-0 ${lado === 'esq' ? 'left-[1%]' : 'right-[1%] -scale-x-100'}`}
    >
      <defs>
        <radialGradient id={`brilho-${base}`}>
          <stop offset="0" stopColor={cor} stopOpacity=".55" />
          <stop offset="1" stopColor={cor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="70" cy="120" rx="76" ry="70" fill={`url(#brilho-${base})`}>
        <animate attributeName="opacity" values=".5;1;.5" dur="4s" repeatCount="indefinite" />
      </ellipse>
      <g fill={cor} fillOpacity=".9" stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round">
        <polygon points="20,180 14,90 30,50 46,90 40,180" />
        <polygon points="55,180 48,70 66,18 84,70 78,180" />
        <polygon points="92,180 90,110 104,80 118,110 114,180" />
      </g>
      <g stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M24 100L22 150M58 70L56 130M96 118L95 150" />
      </g>
      <Brilhinho x={66} y={24} s={1} cor="#fff" dur={2.6} ini={0} />
      <Brilhinho x={104} y={86} s={0.8} cor="#fff" dur={3.2} ini={1.3} />
    </svg>
  )
}

const ASA_CIMA = 'M-6 0C-18 -16 -36 -14 -46 -4C-40 -2 -36 3 -32 9C-27 3 -16 5 -6 7Z'
const ASA_BAIXO = 'M-6 0C-18 8 -36 16 -46 26C-40 20 -36 18 -32 16C-27 20 -16 14 -6 7Z'

function Morcego({ y, dur, ini, e }: { y: number; dur: number; ini: number; e: number }) {
  return (
    <g>
      <animateMotion
        dur={`${dur}s`}
        begin={`${ini}s`}
        repeatCount="indefinite"
        path={`M-80 ${y}C250 ${y - 90} 520 ${y + 80} 800 ${y - 30}S1180 ${y + 40} 1300 ${y}`}
      />
      <g transform={`scale(${e})`} stroke={CONTORNO} strokeWidth="3.5" strokeLinejoin="round" fill="#3a2a78">
        {[1, -1].map((l) => (
          <path key={l} d={ASA_CIMA} transform={`scale(${l} 1)`}>
            <animate attributeName="d" values={`${ASA_CIMA};${ASA_BAIXO};${ASA_CIMA}`} dur="0.5s" repeatCount="indefinite" />
          </path>
        ))}
        <ellipse rx="9" ry="11" />
        <path d="M-6 -8L-9 -18L-1 -11ZM6 -8L9 -18L1 -11Z" />
        <g fill="#ffd23f" stroke="none">
          <circle cx="-3.5" cy="-3" r="1.8" />
          <circle cx="3.5" cy="-3" r="1.8" />
        </g>
      </g>
    </g>
  )
}

function Cogumelo({ x, cor, e }: { x: string; cor: string; e: number }) {
  return (
    <svg viewBox="0 0 60 60" width={60 * e} height={60 * e} className="absolute bottom-[44px] overflow-visible" style={{ left: x }}>
      <ellipse cx="30" cy="30" rx="34" ry="30" fill={cor} opacity=".25">
        <animate attributeName="opacity" values=".15;.4;.15" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <g stroke={CONTORNO} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M22 56L24 34H36L38 56Z" fill="#f4f0ff" />
        <path d="M6 36C6 14 20 6 30 6S54 14 54 36Z" fill={cor} />
      </g>
      <g fill="#fff" opacity=".85">
        <circle cx="20" cy="24" r="4" />
        <circle cx="36" cy="18" r="3" />
        <circle cx="43" cy="29" r="3.5" />
      </g>
    </svg>
  )
}

const GOTAS = [8, 22, 37, 55, 68, 84]

/** Camada da caverna: estalactites, cristais brilhando e gotas caindo. */
export default function FundoCaverna() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        WebkitMaskImage: 'linear-gradient(transparent 0, #000 140px, #000 calc(100% - 200px), transparent 100%)',
        maskImage: 'linear-gradient(transparent 0, #000 140px, #000 calc(100% - 200px), transparent 100%)',
      }}
    >
      <Pontas cima />
      <Pontas cima={false} />
      <Cristais lado="esq" cor="#2de2e6" base="a" />
      <Cristais lado="dir" cor="#8a6bff" base="b" />
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMin slice" className="absolute left-0 top-[70px] h-[420px] w-full">
        <Morcego y={160} dur={22} ini={1} e={1} />
        <Morcego y={250} dur={30} ini={9} e={0.7} />
        <Morcego y={90} dur={26} ini={16} e={0.85} />
      </svg>
      <Cogumelo x="22%" cor="#2de2e6" e={1.1} />
      <Cogumelo x="26%" cor="#ff2e88" e={0.7} />
      <Cogumelo x="70%" cor="#8a6bff" e={1} />
      {GOTAS.map((x, i) => (
        <svg key={x} viewBox="0 0 10 14" width="10" height="14" className="absolute top-[90px]" style={{ left: `${x}%` }}>
          <path d="M5 0C8 6 10 8 10 10A5 5 0 0 1 0 10C0 8 2 6 5 0Z" fill="#7fe6ff" opacity="0">
            <animateTransform attributeName="transform" type="translate" values="0 0;0 260" dur={`${3 + (i % 3)}s`} begin={`-${i * 1.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;.9;.9;0" keyTimes="0;.1;.8;1" dur={`${3 + (i % 3)}s`} begin={`-${i * 1.3}s`} repeatCount="indefinite" />
          </path>
        </svg>
      ))}
    </div>
  )
}
