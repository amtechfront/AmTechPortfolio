import { rnd } from '../lib/aleatorio'
import { CONTORNO } from '../lib/estilo'
import { Brilhinho, Forma } from './Desenho'

const ESTRELAS = Array.from({ length: 56 }, (_, i) => ({
  x: rnd(i) * 1200,
  y: rnd(i + 100) * 760,
  r: 0.8 + rnd(i + 200) * 1.4,
  dur: 2 + rnd(i + 300) * 4,
}))

const BRILHOS = Array.from({ length: 16 }, (_, i) => ({
  x: rnd(i + 400) * 1200,
  y: rnd(i + 500) * 700,
  s: 0.7 + rnd(i + 600) * 0.9,
  cor: ['#ffffff', '#2de2e6', '#ffd23f', '#ff8fc0'][i % 4],
  dur: 3 + rnd(i + 700) * 3,
  ini: rnd(i + 800) * 5,
}))

type Trajeto = { x0: number; y0: number; x1: number; y1: number }

function Fumaca({ i }: { i: number }) {
  return (
    <circle r="7" fill="#e9e4f5" opacity="0">
      <animateTransform attributeName="transform" type="translate" values="0 40;0 150" dur="1.5s" begin={`-${i * 0.5}s`} repeatCount="indefinite" />
      <animate attributeName="r" values="6;20" dur="1.5s" begin={`-${i * 0.5}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values=".85;0" dur="1.5s" begin={`-${i * 0.5}s`} repeatCount="indefinite" />
    </circle>
  )
}

/** Foguete cartoon com chama em camadas e fumaça. Desenhado apontando para cima. */
function Foguete({ t, escala, dur, inicio }: { t: Trajeto; escala: number; dur: number; inicio: number }) {
  const ang = (Math.atan2(t.x1 - t.x0, -(t.y1 - t.y0)) * 180) / Math.PI
  return (
    <g opacity="0">
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.37;.4;1" dur={`${dur}s`} begin={`${inicio}s`} repeatCount="indefinite" />
      <animateTransform
        attributeName="transform"
        type="translate"
        values={`${t.x0} ${t.y0};${t.x1} ${t.y1};${t.x1} ${t.y1}`}
        keyTimes="0;.4;1"
        dur={`${dur}s`}
        begin={`${inicio}s`}
        repeatCount="indefinite"
      />
      <g transform={`rotate(${ang.toFixed(1)}) scale(${escala})`}>
        {[0, 1, 2].map((i) => (
          <Fumaca key={i} i={i} />
        ))}
        <g transform="translate(0 30)">
          <g>
            <animateTransform attributeName="transform" type="scale" values="1 1;1 1.25;1 .9;1 1.15;1 1" dur="0.4s" repeatCount="indefinite" />
            <Forma>
              <path d="M-11 0Q-17 40 0 78Q17 40 11 0Z" fill="#ff2e88" />
            </Forma>
            <path d="M-6 2Q-10 28 0 54Q10 28 6 2Z" fill="#ffd23f" />
            <path d="M-3 2Q-5 16 0 28Q5 16 3 2Z" fill="#fff" />
          </g>
        </g>
        <Forma>
          <path d="M-12 2L-32 34L-32 44L-12 30Z" fill="#ff2e88" />
          <path d="M12 2L32 34L32 44L12 30Z" fill="#ff2e88" />
          <path d="M0 -52C22 -34 22 12 15 32L-15 32C-22 12 -22 -34 0 -52Z" fill="#f4f0ff" />
          <path d="M-18 10H18L16 20H-16Z" fill="#2de2e6" />
          <path d="M0 -52C10 -43 15 -37 17 -30L-17 -30C-15 -37 -10 -43 0 -52Z" fill="#ff2e88" />
          <rect x="-10" y="32" width="20" height="8" rx="2" fill="#8f86b3" />
          <circle cy="-12" r="9.5" fill="#2de2e6" />
        </Forma>
        <path d="M-10 -26C-13 -10 -12 2 -10 8" stroke="#fff" strokeOpacity=".7" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M-5 -15A5 5 0 0 1 1 -18" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Planeta() {
  return (
    <g>
      <animateTransform attributeName="transform" type="translate" values="1168 380;1168 366;1168 380" dur="14s" repeatCount="indefinite" />
      <clipPath id="recorte-planeta">
        <circle r="62" />
      </clipPath>
      <g transform="rotate(-18)">
        <ellipse rx="120" ry="28" fill="none" stroke={CONTORNO} strokeWidth="14" />
        <ellipse rx="120" ry="28" fill="none" stroke="#ffd23f" strokeWidth="7" />
        <circle r="62" fill="url(#planetaA)" stroke={CONTORNO} strokeWidth="5" />
        <g clipPath="url(#recorte-planeta)">
          <g fill="#fff" opacity=".16">
            <rect x="-62" y="-32" width="124" height="9" />
            <rect x="-62" y="-8" width="124" height="14" />
            <rect x="-62" y="22" width="124" height="7" />
          </g>
          <circle cx="22" cy="20" r="9" fill="#2a1a6a" opacity=".5" />
          <circle cx="-24" cy="-14" r="6" fill="#2a1a6a" opacity=".5" />
        </g>
        <path d="M-40 -34A52 52 0 0 1 -10 -52" stroke="#fff" strokeOpacity=".85" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M-120 0A120 28 0 0 0 120 0" fill="none" stroke={CONTORNO} strokeWidth="14" />
        <path d="M-120 0A120 28 0 0 0 120 0" fill="none" stroke="#ffd23f" strokeWidth="7" />
      </g>
      <g>
        <animateMotion dur="22s" repeatCount="indefinite" path="M-160 0a160 42 0 1 0 320 0a160 42 0 1 0 -320 0" />
        <circle r="9" fill="#cfd6ff" stroke={CONTORNO} strokeWidth="3.5" />
        <circle cx="-2" cy="-2" r="2.5" fill="#8f86b3" />
      </g>
    </g>
  )
}

function PlanetaPequeno() {
  return (
    <g>
      <animateTransform attributeName="transform" type="translate" values="36 650;36 662;36 650" dur="11s" repeatCount="indefinite" />
      <circle r="46" fill="url(#planetaB)" stroke={CONTORNO} strokeWidth="5" />
      <g fill="#7a1b3a" opacity=".45" stroke={CONTORNO} strokeWidth="2">
        <ellipse cx="-12" cy="-10" rx="11" ry="7" />
        <ellipse cx="14" cy="14" rx="8" ry="5" />
        <ellipse cx="6" cy="-22" rx="5" ry="3" />
      </g>
      <path d="M-30 -26A38 38 0 0 1 -8 -40" stroke="#fff" strokeOpacity=".85" strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  )
}

/** Camada do espaço atrás do texto: foguetes, planetas, asteroides, estrelas e nebulosas. */
export default function Espaco() {
  return (
    <svg
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[2] h-[1000px] w-full"
    >
      <defs>
        <radialGradient id="nebulaA">
          <stop offset="0" stopColor="#8a6bff" stopOpacity=".34" />
          <stop offset="1" stopColor="#8a6bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nebulaB">
          <stop offset="0" stopColor="#2de2e6" stopOpacity=".24" />
          <stop offset="1" stopColor="#2de2e6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nebulaC">
          <stop offset="0" stopColor="#ff2e88" stopOpacity=".22" />
          <stop offset="1" stopColor="#ff2e88" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="planetaA" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#7be8ee" />
          <stop offset=".5" stopColor="#6a5be0" />
          <stop offset="1" stopColor="#2a1a6a" />
        </radialGradient>
        <radialGradient id="planetaB" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#ffc08a" />
          <stop offset=".55" stopColor="#e0457a" />
          <stop offset="1" stopColor="#5a1840" />
        </radialGradient>
      </defs>

      <ellipse cx="170" cy="330" rx="340" ry="230" fill="url(#nebulaA)">
        <animate attributeName="opacity" values=".7;1;.7" dur="12s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="1010" cy="640" rx="360" ry="200" fill="url(#nebulaB)">
        <animate attributeName="opacity" values="1;.6;1" dur="15s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="620" cy="140" rx="300" ry="120" fill="url(#nebulaC)">
        <animate attributeName="opacity" values=".6;1;.6" dur="18s" repeatCount="indefinite" />
      </ellipse>

      {ESTRELAS.map((e, i) => (
        <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#fff" opacity=".4">
          <animate attributeName="opacity" values=".2;1;.2" dur={`${e.dur}s`} begin={`-${i % 5}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {BRILHOS.map((b, i) => (
        <Brilhinho key={i} {...b} />
      ))}

      <Planeta />
      <PlanetaPequeno />

      <Foguete t={{ x0: -120, y0: 560, x1: 1320, y1: 190 }} escala={1} dur={42} inicio={6} />
      <Foguete t={{ x0: 1320, y0: 700, x1: -120, y1: 420 }} escala={0.7} dur={56} inicio={30} />
    </svg>
  )
}
