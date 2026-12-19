import type { CSSProperties, ReactNode } from 'react'
import { CONTORNO } from '../../lib/estilo'
import { Forma, Linha } from '../Desenho'

type NadadorProps = { y: string; dur: number; atraso: number; volta?: boolean; x?: string; e?: number; children: ReactNode }

/** Atravessa a tela nadando, num ritmo bem lento. Quem olha da direita pra esquerda usa `volta`. */
export function Nadador({ y, dur, atraso, volta = false, x = '30vw', e = 1, children }: NadadorProps) {
  const estilo = { top: y, '--x': x, '--d': `${dur}s`, '--atraso': `-${atraso}s` } as CSSProperties
  return (
    <div className={`nadar absolute left-0 ${volta ? 'nadar-volta' : ''}`} style={estilo}>
      <div style={{ transform: volta ? `scale(${-e}, ${e})` : `scale(${e})`, transformOrigin: 'left top' }}>
        {children}
      </div>
    </div>
  )
}

/** Fica parado num canto, só balançando. */
export function Parado({ x, y, e = 1, children }: { x: string; y: string; e?: number; children: ReactNode }) {
  return (
    <div className="absolute" style={{ left: x, top: y, transform: `scale(${e})`, transformOrigin: 'left top' }}>
      {children}
    </div>
  )
}

const ondula = (dur: number, a = 10) => (
  <animateTransform attributeName="transform" type="translate" values={`0 0;0 -${a};0 0`} dur={`${dur}s`} repeatCount="indefinite" />
)

const id = (...cores: string[]) => 'g' + cores.map((c) => c.replace('#', '')).join('')

/** Degradê vertical reutilizável. */
function Vert({ nome, de, ate, meio }: { nome: string; de: string; ate: string; meio?: string }) {
  return (
    <linearGradient id={nome} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={de} />
      {meio && <stop offset=".55" stopColor={meio} />}
      <stop offset="1" stopColor={ate} />
    </linearGradient>
  )
}

/** Peixe tropical com escamas, barriga clara e nadadeiras translúcidas. Olha para a direita. */
export function Peixe({ cor, cor2, e = 1 }: { cor: string; cor2: string; e?: number }) {
  const g = id(cor, cor2)
  return (
    <svg viewBox="-50 -32 100 64" width={100 * e} height={64 * e} aria-hidden="true">
      <defs>
        <Vert nome={g} de={cor} ate={cor2} />
      </defs>
      <g>
        {ondula(2.4 + e, 4)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-16 -20 0;16 -20 0;-16 -20 0" dur="0.5s" repeatCount="indefinite" />
          <Forma>
            <path d="M-18 0L-48 -20Q-40 0 -48 20Z" fill={cor2} fillOpacity=".9" />
          </Forma>
          <path d="M-24 0L-40 -11M-24 0L-42 0M-24 0L-40 11" stroke="#fff" strokeOpacity=".4" strokeWidth="1.8" />
        </g>
        <Forma>
          <path d="M-10 -16Q4 -34 18 -15Z" fill={cor2} fillOpacity=".9" />
          <path d="M-4 16Q4 30 14 17Z" fill={cor2} fillOpacity=".9" />
          <ellipse rx="29" ry="19" fill={`url(#${g})`} />
        </Forma>
        <path d="M-22 8Q0 22 24 8Q2 18 -22 8Z" fill="#fff" opacity=".45" />
        <g stroke="#fff" strokeOpacity=".28" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M-12 -6Q-8 -2 -12 2M-4 -8Q0 -4 -4 0M-4 4Q0 8 -4 12M-12 6Q-8 10 -12 14" />
        </g>
        <path d="M12 -14Q16 -2 12 14" stroke={cor2} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".9" />
        <circle cx="19" cy="-4" r="6.5" fill="#fff" stroke={CONTORNO} strokeWidth="2.6" />
        <circle cx="20.5" cy="-4" r="3.2" fill={CONTORNO} />
        <circle cx="21.6" cy="-5.4" r="1.1" fill="#fff" />
        <path d="M28 3Q31 5 29 8" stroke={CONTORNO} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M-16 -12Q-2 -20 14 -14" stroke="#fff" strokeOpacity=".55" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Peixe-palhaço laranja com listras brancas. */
export function PeixePalhaco({ e = 1 }: { e?: number }) {
  return (
    <svg viewBox="-42 -26 84 52" width={84 * e} height={52 * e} aria-hidden="true">
      <defs>
        <Vert nome="palhaco" de="#ff9a3a" ate="#ee5a0c" />
      </defs>
      <g>
        {ondula(3, 3)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-12 -18 0;12 -18 0;-12 -18 0" dur="0.45s" repeatCount="indefinite" />
          <Forma>
            <path d="M-16 0L-40 -14Q-35 0 -40 14Z" fill="#ff7a1a" />
          </Forma>
        </g>
        <Forma>
          <path d="M-6 -15Q4 -30 16 -13Z" fill="#ff7a1a" />
          <ellipse rx="25" ry="17" fill="url(#palhaco)" />
        </Forma>
        <g stroke={CONTORNO} strokeWidth="2.6" fill="#fff">
          <path d="M7 -16.5Q13 0 7 16.5L13 15.5Q18 0 13 -15.5Z" />
          <path d="M-12 -14Q-8 0 -12 14L-6 15Q-2 0 -6 -15Z" />
        </g>
        <circle cx="16" cy="-3" r="5" fill="#fff" stroke={CONTORNO} strokeWidth="2.2" />
        <circle cx="17" cy="-3" r="2.3" fill={CONTORNO} />
        <path d="M-14 -8Q-4 -14 4 -12" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Tartaruga marinha com casco de gomos. Olha para a direita. */
export function Tartaruga() {
  return (
    <svg viewBox="-92 -54 184 108" width="184" height="108" aria-hidden="true">
      <defs>
        <Vert nome="casco" de="#52d68a" ate="#1b8a52" />
        <Vert nome="pele" de="#8fe6a8" ate="#4cb877" />
      </defs>
      <g>
        {ondula(5, 8)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="8 -32 18;-10 -32 18;8 -32 18" dur="2.4s" repeatCount="indefinite" />
          <Forma>
            <path d="M-30 18Q-62 30 -70 46Q-44 46 -22 28Z" fill="url(#pele)" />
          </Forma>
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-14 -46 22;10 -46 22;-14 -46 22" dur="2.4s" begin="-.6s" repeatCount="indefinite" />
          <Forma>
            <path d="M-46 22Q-74 18 -82 28Q-60 38 -40 30Z" fill="url(#pele)" />
          </Forma>
        </g>
        <Forma>
          <ellipse cx="62" cy="-4" rx="20" ry="15" fill="url(#pele)" />
        </Forma>
        <circle cx="70" cy="-9" r="5" fill="#fff" stroke={CONTORNO} strokeWidth="2.2" />
        <circle cx="71.4" cy="-9" r="2.3" fill={CONTORNO} />
        <circle cx="72" cy="-10" r=".9" fill="#fff" />
        <path d="M62 3Q71 7 79 2" stroke={CONTORNO} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <Forma>
          <path d="M-56 22Q-56 -38 0 -38Q56 -38 56 22Z" fill="url(#casco)" />
        </Forma>
        <path d="M-52 22H52" stroke="#c9f2a4" strokeWidth="5" strokeLinecap="round" />
        <g stroke="#0f6038" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M-18 -32L-28 -10L-8 6L14 -10L6 -32Z" />
          <path d="M-28 -10L-50 4M-8 6V22M14 -10L38 4M6 -32V-38M-18 -32L-30 -26M6 -32L24 -28" />
        </g>
        <path d="M-42 -14Q-32 -30 -16 -33" stroke="#fff" strokeOpacity=".5" strokeWidth="4" fill="none" strokeLinecap="round" />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-22 22 14;18 22 14;-22 22 14" dur="2.4s" repeatCount="indefinite" />
          <Forma>
            <path d="M20 14Q54 36 82 30Q62 10 32 6Z" fill="url(#pele)" />
          </Forma>
        </g>
      </g>
    </svg>
  )
}

/** Submarino amarelo com hélice girando e faróis. Olha para a direita. */
export function Submarino() {
  return (
    <svg viewBox="-135 -90 300 160" width="300" height="160" aria-hidden="true" className="overflow-visible">
      <defs>
        <Vert nome="sub" de="#ffe36a" ate="#f0a800" />
        <radialGradient id="vidro" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#d6f6ff" />
          <stop offset="1" stopColor="#2f9ad6" />
        </radialGradient>
      </defs>
      <g>
        {ondula(4, 6)}
        <path d="M110 8L240 -26V40Z" fill="#fff6a8" opacity=".2" />
        <ellipse cx="-122" cy="8" rx="4" ry="17" fill="#8f86b3" stroke={CONTORNO} strokeWidth="3">
          <animate attributeName="ry" values="17;4;17" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
        <Forma>
          <path d="M-104 -8L-130 -38L-114 4Z" fill="#ff2e88" />
          <path d="M-104 22L-130 48L-114 8Z" fill="#ff2e88" />
          <rect x="-20" y="-68" width="60" height="36" rx="13" fill="url(#sub)" />
          <ellipse rx="112" ry="40" fill="url(#sub)" />
        </Forma>
        <Linha d="M28 -68V-86H52" cor="#cfd6ff" w={5} contorno={3} />
        <circle cx="54" cy="-86" r="4" fill="#ff2e88" stroke={CONTORNO} strokeWidth="2" />
        <path d="M-96 20Q0 48 96 20" stroke="#d98f00" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M-84 -20Q-20 -38 44 -32" stroke="#fff" strokeOpacity=".75" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="-18" y="-60" width="54" height="9" rx="4" fill="#ff2e88" opacity=".9" />
        {[-56, -10, 36].map((x) => (
          <g key={x}>
            <circle cx={x} cy="2" r="15" fill="#d98f00" stroke={CONTORNO} strokeWidth="4" />
            <circle cx={x} cy="2" r="11" fill="url(#vidro)" />
            <path d={`M${x - 6} -2A8 8 0 0 1 ${x + 1} -7`} stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </g>
        ))}
        <g fill="#d98f00">
          {[-96, -76, 76, 96].map((x) => (
            <circle key={x} cx={x} cy="-6" r="2" />
          ))}
        </g>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="-128" cy="6" r="5" fill="#cfefff" opacity="0">
            <animateTransform attributeName="transform" type="translate" values="0 0;-60 -30" dur="2s" begin={`-${i * 0.66}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;.8;0" dur="2s" begin={`-${i * 0.66}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  )
}

/** Água-viva com o sino brilhando por dentro e braços ondulados. */
export function AguaViva({ cor = '#ff8fc0', e = 1 }: { cor?: string; e?: number }) {
  const g = 'av' + cor.replace('#', '')
  const t = (a: number) => [`M${a} 6Q${a - 9} 32 ${a} 58T${a - 5} 112`, `M${a} 6Q${a + 9} 32 ${a} 58T${a + 5} 112`, `M${a} 6Q${a - 9} 32 ${a} 58T${a - 5} 112`]
  return (
    <svg viewBox="-60 -40 120 160" width={120 * e} height={160 * e} aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id={g} cx=".5" cy=".4" r=".7">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".45" stopColor={cor} stopOpacity=".8" />
          <stop offset="1" stopColor={cor} stopOpacity=".55" />
        </radialGradient>
      </defs>
      <g>
        {ondula(6, 18)}
        <ellipse cy="-4" rx="62" ry="50" fill={cor} opacity=".18">
          <animate attributeName="opacity" values=".1;.3;.1" dur="2.6s" repeatCount="indefinite" />
        </ellipse>
        <g stroke={cor} strokeLinecap="round" fill="none">
          {[-26, -9, 9, 26].map((a, i) => (
            <path key={a} d={t(a)[0]} strokeWidth="4.5" opacity=".9">
              <animate attributeName="d" values={t(a).join(';')} dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" />
            </path>
          ))}
          {[-16, 0, 16].map((a, i) => (
            <path key={a} d={`M${a} 6Q${a + 14} 30 ${a} 50Q${a - 12} 66 ${a + 6} 82`} strokeWidth="9" opacity=".55">
              <animate attributeName="d" values={`M${a} 6Q${a + 14} 30 ${a} 50Q${a - 12} 66 ${a + 6} 82;M${a} 6Q${a - 14} 30 ${a} 50Q${a + 12} 66 ${a - 6} 82;M${a} 6Q${a + 14} 30 ${a} 50Q${a - 12} 66 ${a + 6} 82`} dur={`${3.2 + i * 0.5}s`} repeatCount="indefinite" />
            </path>
          ))}
        </g>
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 1;1.08 .9;1 1" dur="2.6s" repeatCount="indefinite" />
          <path d="M-46 6A46 42 0 0 1 46 6Q34 16 23 8Q11 18 0 9Q-11 18 -23 8Q-34 16 -46 6Z" fill={`url(#${g})`} stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round" />
          <path d="M-30 -14A34 28 0 0 1 4 -30" stroke="#fff" strokeOpacity=".8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <g fill="#fff" opacity=".8">
            <circle cx="-14" cy="-6" r="3.5" />
            <circle cx="14" cy="-12" r="2.6" />
            <circle cx="24" cy="-2" r="2.2" />
          </g>
        </g>
      </g>
    </svg>
  )
}

/** Tubarão com barriga clara, guelras e fileira de dentes. Olha para a direita. */
export function Tubarao() {
  return (
    <svg viewBox="-165 -66 335 130" width="335" height="130" aria-hidden="true">
      <defs>
        <Vert nome="tubarao" de="#4a5f92" ate="#8da0cc" />
      </defs>
      <g>
        {ondula(7, 6)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-6 -100 0;6 -100 0;-6 -100 0" dur="1.6s" repeatCount="indefinite" />
          <Forma>
            <path d="M-96 0Q-126 -16 -154 -46Q-138 -6 -150 0Q-138 6 -150 48Q-126 16 -96 0Z" fill="#4a5f92" />
          </Forma>
        </g>
        <Forma>
          <path d="M-18 -30L8 -66L28 -28Z" fill="#4a5f92" />
          <path d="M-100 0Q-40 -46 50 -36Q122 -28 152 6Q112 20 50 30Q-40 40 -100 0Z" fill="url(#tubarao)" />
          <path d="M12 16L-14 56L-32 18Z" fill="#3e5080" />
          <path d="M-60 14L-84 34L-70 14Z" fill="#3e5080" />
        </Forma>
        <path d="M-74 8Q10 40 104 24Q64 32 -20 30Q-62 24 -74 8Z" fill="#eef3ff" opacity=".95" />
        <g stroke={CONTORNO} strokeOpacity=".5" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d="M58 -12Q62 -4 58 4M68 -12Q72 -4 68 4M78 -11Q82 -4 78 3" />
        </g>
        <path d="M62 6Q112 20 150 8" stroke={CONTORNO} strokeWidth="4" fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${94 + i * 10} ${14 + i * 0.9}l4 9l4 -10Z`} fill="#fff" stroke={CONTORNO} strokeWidth="1.6" strokeLinejoin="round" />
        ))}
        <circle cx="108" cy="-8" r="6" fill="#fff" stroke={CONTORNO} strokeWidth="2.6" />
        <circle cx="109.6" cy="-8" r="2.8" fill={CONTORNO} />
        <path d="M-58 -24Q-8 -38 42 -28" stroke="#fff" strokeOpacity=".35" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Baleia-jubarte com barriga estriada. Olha para a direita. */
export function Baleia() {
  const estrias = [12, 20, 28, 36, 44]
  return (
    <svg viewBox="-250 -90 460 190" width="460" height="190" aria-hidden="true">
      <defs>
        <Vert nome="baleia" de="#2c4c9a" ate="#4f78c8" />
      </defs>
      <g>
        {ondula(9, 10)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-7 -176 14;7 -176 14;-7 -176 14" dur="3.2s" repeatCount="indefinite" />
          <Forma>
            <path d="M-170 16L-214 -8C-232 -20 -234 -42 -224 -58C-208 -40 -194 -34 -172 -30Z" fill="#2c4c9a" />
            <path d="M-170 22L-214 48C-234 54 -238 74 -226 84C-212 70 -196 64 -172 54Z" fill="#2c4c9a" />
          </Forma>
        </g>
        <Forma>
          <path d="M-190 12C-170 -40 -70 -72 40 -58C130 -46 196 -8 204 22C150 42 60 62 -40 58C-110 54 -172 42 -190 12Z" fill="url(#baleia)" />
        </Forma>
        <path d="M-30 46Q90 68 190 28Q110 52 -30 52Z" fill="#e6efff" />
        <g stroke="#e6efff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".9">
          {estrias.map((y, i) => (
            <path key={y} d={`M${60 + i * 6} ${y + 20}Q${120 + i * 4} ${y + 30} ${176 - i * 6} ${y + 6}`} />
          ))}
        </g>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-10 60 30;14 60 30;-10 60 30" dur="3.2s" repeatCount="indefinite" />
          <Forma>
            <path d="M70 26Q96 74 54 96Q60 66 44 40Z" fill="#2c4c9a" />
          </Forma>
        </g>
        <path d="M200 20Q150 36 96 30" stroke={CONTORNO} strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="120" cy="10" r="5.5" fill="#fff" stroke={CONTORNO} strokeWidth="2.6" />
        <circle cx="121.4" cy="10" r="2.6" fill={CONTORNO} />
        <path d="M-120 -30Q-30 -64 60 -50" stroke="#fff" strokeOpacity=".3" strokeWidth="6" fill="none" strokeLinecap="round" />
        <g fill="#cfe0ff" opacity=".8">
          <circle cx="150" cy="-30" r="4" />
          <circle cx="164" cy="-44" r="3" />
          <circle cx="158" cy="-58" r="2.4" />
        </g>
      </g>
    </svg>
  )
}

const ASA_A = 'M0 0C30 -44 90 -52 140 -18C108 -14 74 4 52 32C36 22 14 14 0 0Z'
const ASA_B = 'M0 0C30 -14 90 -8 140 22C108 18 74 22 52 40C36 34 14 18 0 0Z'

/** Arraia-manta batendo as asas. Vista de cima, indo para a direita. */
export function Arraia() {
  return (
    <svg viewBox="-160 -70 320 140" width="320" height="140" aria-hidden="true">
      <defs>
        <Vert nome="manta" de="#233f86" ate="#4d6fc4" />
      </defs>
      <g>
        {ondula(6, 9)}
        <path d="M-30 2Q-110 8 -150 44" stroke={CONTORNO} strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M-30 2Q-110 8 -150 44" stroke="#4d6fc4" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[1, -1].map((l) => (
          <g key={l} transform={`scale(1 ${l})`} stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round">
            <path d={ASA_A} fill="url(#manta)" transform="scale(-1 1)">
              <animate attributeName="d" values={`${ASA_A};${ASA_B};${ASA_A}`} dur="2.4s" repeatCount="indefinite" />
            </path>
            <path d={ASA_A} fill="url(#manta)">
              <animate attributeName="d" values={`${ASA_A};${ASA_B};${ASA_A}`} dur="2.4s" repeatCount="indefinite" />
            </path>
          </g>
        ))}
        <Forma>
          <ellipse rx="44" ry="26" fill="url(#manta)" />
          <path d="M40 -14Q60 -22 66 -10Q56 -6 44 -8ZM40 14Q60 22 66 10Q56 6 44 8Z" fill="url(#manta)" />
        </Forma>
        <g fill="#fff" opacity=".7">
          <circle cx="-8" cy="-6" r="3" />
          <circle cx="6" cy="2" r="3" />
          <circle cx="-14" cy="8" r="2.4" />
        </g>
        <circle cx="30" cy="-10" r="4" fill="#fff" stroke={CONTORNO} strokeWidth="2" />
        <circle cx="30" cy="10" r="4" fill="#fff" stroke={CONTORNO} strokeWidth="2" />
      </g>
    </svg>
  )
}

/** Baiacu redondinho, que infla e desinfla. */
export function Baiacu({ e = 1 }: { e?: number }) {
  const espinhos = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2
    return `M${(Math.cos(a - 0.16) * 27).toFixed(1)} ${(Math.sin(a - 0.16) * 27).toFixed(1)}L${(Math.cos(a) * 36).toFixed(1)} ${(Math.sin(a) * 36).toFixed(1)}L${(Math.cos(a + 0.16) * 27).toFixed(1)} ${(Math.sin(a + 0.16) * 27).toFixed(1)}Z`
  }).join('')
  return (
    <svg viewBox="-52 -44 104 88" width={104 * e} height={88 * e} aria-hidden="true">
      <defs>
        <Vert nome="baiacu" de="#ffe36a" ate="#f0a020" />
      </defs>
      <g>
        {ondula(4, 5)}
        <g>
          <animateTransform attributeName="transform" type="scale" values="1;1.14;1" dur="3s" repeatCount="indefinite" />
          <g>
            <animateTransform attributeName="transform" type="rotate" values="-14 -30 0;14 -30 0;-14 -30 0" dur="0.5s" repeatCount="indefinite" />
            <Forma>
              <path d="M-26 0L-48 -14Q-42 0 -48 14Z" fill="#f0a020" />
            </Forma>
          </g>
          <Forma>
            <path d={espinhos} fill="#c97a10" strokeWidth="2.5" />
            <circle r="28" fill="url(#baiacu)" />
          </Forma>
          <path d="M-18 12Q0 30 20 14Q0 22 -18 12Z" fill="#fff" opacity=".5" />
          <circle cx="12" cy="-6" r="9" fill="#fff" stroke={CONTORNO} strokeWidth="3" />
          <circle cx="14" cy="-6" r="4.4" fill={CONTORNO} />
          <circle cx="15.5" cy="-8" r="1.5" fill="#fff" />
          <circle cx="29" cy="6" r="3.5" fill="#ff6a3a" stroke={CONTORNO} strokeWidth="2.2" />
          <g fill="#c97a10" opacity=".7">
            <circle cx="-12" cy="-12" r="3" />
            <circle cx="-2" cy="-18" r="2.4" />
            <circle cx="-16" cy="2" r="2.4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

/** Cavalo-marinho com a cauda enrolada. */
export function CavaloMarinho() {
  return (
    <svg viewBox="-34 -66 68 132" width="68" height="132" aria-hidden="true" className="overflow-visible">
      <defs>
        <Vert nome="cavalo" de="#ffcf5a" ate="#ff8a2a" />
      </defs>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-4 0 40;4 0 40;-4 0 40" dur="3.4s" repeatCount="indefinite" />
        <Forma>
          <path d="M-4 52Q-24 72 -10 82Q4 90 12 76Q16 62 4 58Q-2 62 4 70" fill="none" stroke={CONTORNO} strokeWidth="14" />
        </Forma>
        <path d="M-4 52Q-24 72 -10 82Q4 90 12 76Q16 62 4 58Q-2 62 4 70" fill="none" stroke="#ff8a2a" strokeWidth="7" strokeLinecap="round" />
        <Forma>
          <path d="M-12 -34Q-4 -62 18 -56Q32 -52 30 -42L44 -42Q46 -36 32 -34Q26 -26 16 -22Q22 0 14 28Q8 50 -6 56Q-20 40 -14 16Q-18 -12 -12 -34Z" fill="url(#cavalo)" />
          <path d="M-8 -46Q-26 -50 -24 -34Q-14 -38 -8 -34Z" fill="#ff8a2a" />
          <path d="M16 -18Q34 -6 26 14Q16 4 12 -6Z" fill="#ff8a2a" fillOpacity=".85" />
        </Forma>
        <g stroke="#c75a10" strokeWidth="2.6" strokeLinecap="round" opacity=".6">
          <path d="M-12 -8Q4 -4 14 -8M-12 6Q4 10 12 6M-10 20Q2 24 10 20M-8 34Q2 38 8 34" />
        </g>
        <circle cx="12" cy="-44" r="5" fill="#fff" stroke={CONTORNO} strokeWidth="2.4" />
        <circle cx="13.4" cy="-44" r="2.3" fill={CONTORNO} />
      </g>
    </svg>
  )
}

/** Polvo rosa com ventosas e tentáculos ondulando. */
export function Polvo() {
  const braco = (x: number, a: number) => `M${x} 20C${x + a} 50 ${x - a} 80 ${x + a * 0.8} 108`
  return (
    <svg viewBox="-80 -64 160 190" width="160" height="190" aria-hidden="true" className="overflow-visible">
      <defs>
        <Vert nome="polvo" de="#ff8fc0" ate="#d63a86" />
      </defs>
      <g>
        {ondula(5, 10)}
        {[-52, -37, -22, -7, 8, 23, 38, 52].map((x, i) => (
          <g key={x} fill="none" strokeLinecap="round">
            <path d={braco(x, 14 + (i % 3) * 4)} stroke={CONTORNO} strokeWidth="16">
              <animate attributeName="d" values={`${braco(x, 14 + (i % 3) * 4)};${braco(x, -(14 + (i % 3) * 4))};${braco(x, 14 + (i % 3) * 4)}`} dur={`${2.6 + i * 0.25}s`} repeatCount="indefinite" />
            </path>
            <path d={braco(x, 14 + (i % 3) * 4)} stroke="#e85a9c" strokeWidth="9">
              <animate attributeName="d" values={`${braco(x, 14 + (i % 3) * 4)};${braco(x, -(14 + (i % 3) * 4))};${braco(x, 14 + (i % 3) * 4)}`} dur={`${2.6 + i * 0.25}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}
        <Forma>
          <path d="M-50 20C-60 -36 -30 -60 0 -60C30 -60 60 -36 50 20Q0 34 -50 20Z" fill="url(#polvo)" />
        </Forma>
        <g fill="#b02a6c" opacity=".5">
          <circle cx="-24" cy="-34" r="5" />
          <circle cx="-8" cy="-46" r="3.4" />
          <circle cx="20" cy="-40" r="4.4" />
          <circle cx="32" cy="-22" r="3" />
        </g>
        <path d="M-32 -30Q-22 -52 0 -54" stroke="#fff" strokeOpacity=".5" strokeWidth="5" fill="none" strokeLinecap="round" />
        {[-1, 1].map((l) => (
          <g key={l}>
            <circle cx={l * 22} cy="-6" r="13" fill="#fff" stroke={CONTORNO} strokeWidth="3.5" />
            <ellipse cx={l * 23} cy="-5" rx="3.6" ry="8" fill={CONTORNO} />
            <circle cx={l * 20} cy="-10" r="2.4" fill="#fff" />
          </g>
        ))}
        <path d="M-8 14Q0 20 8 14" stroke={CONTORNO} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** Peixe-lanterna pequeno, com pontinhos de luz. */
export function Lanterna({ e = 1 }: { e?: number }) {
  return (
    <svg viewBox="-42 -22 84 44" width={84 * e} height={44 * e} aria-hidden="true">
      <defs>
        <Vert nome="lanterna" de="#3a54b0" ate="#18265e" />
      </defs>
      <g>
        {ondula(3, 4)}
        <Forma>
          <path d="M-14 0L-40 -14Q-35 0 -40 14Z" fill="#24367e" />
          <path d="M-6 -12Q2 -22 10 -11Z" fill="#24367e" />
          <ellipse rx="25" ry="14" fill="url(#lanterna)" />
        </Forma>
        <circle cx="14" cy="-3" r="5.4" fill="#cfefff" stroke={CONTORNO} strokeWidth="2" />
        <circle cx="15.4" cy="-3" r="2.4" fill={CONTORNO} />
        {[-18, -10, -2, 6, 14, 20].map((x, i) => (
          <circle key={x} cx={x} cy="8" r="2.2" fill="#7fe6ff">
            <animate attributeName="opacity" values="1;.2;1" dur="1.6s" begin={`-${i * 0.3}s`} repeatCount="indefinite" />
          </circle>
        ))}
        <circle cx="-4" cy="-2" r="2" fill="#7fe6ff" opacity=".8" />
      </g>
    </svg>
  )
}

function dentes(x0: number, x1: number, y: number, sentido: 1 | -1, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / (n - 1)
    return `M${x.toFixed(1)} ${y}l5 ${(sentido * 13).toFixed(0)}l5 ${(-sentido * 13).toFixed(0)}Z`
  }).join('')
}

/** Tamboril das profundezas, com a isca brilhando. Olha para a direita. */
export function Tamboril() {
  return (
    <svg viewBox="-112 -96 236 190" width="236" height="190" aria-hidden="true" className="overflow-visible">
      <defs>
        <Vert nome="tamboril" de="#5c3c96" ate="#2c1c58" />
        <radialGradient id="isca">
          <stop offset="0" stopColor="#fff6a8" />
          <stop offset="1" stopColor="#fff6a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g>
        {ondula(5, 8)}
        <circle cx="56" cy="-82" r="34" fill="url(#isca)">
          <animate attributeName="r" values="24;44;24" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;.4;1" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <Linha d="M14 -38Q8 -82 54 -82" cor="#3a2a6a" w={4} contorno={2.5} />
        <circle cx="56" cy="-82" r="9" fill="#fff6a8" stroke={CONTORNO} strokeWidth="3" />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-8 -70 0;8 -70 0;-8 -70 0" dur="1.2s" repeatCount="indefinite" />
          <Forma>
            <path d="M-66 0L-106 -28L-98 0L-106 28Z" fill="#3a2a6a" />
          </Forma>
        </g>
        <Forma>
          <path d="M-14 -44L-2 -66L12 -42Z" fill="#3a2a6a" />
          <path d="M-74 0C-74 -44 -30 -54 10 -48C54 -42 76 -20 76 8C76 44 32 60 -10 58C-54 56 -74 40 -74 0Z" fill="url(#tamboril)" />
        </Forma>
        <path d="M-52 -24Q-20 -44 22 -38" stroke="#fff" strokeOpacity=".25" strokeWidth="5" fill="none" strokeLinecap="round" />
        <g fill="#7fe6ff" opacity=".7">
          {[-30, -14, 2, 18].map((x, i) => (
            <circle key={x} cx={x} cy={30 - i} r="2.4" />
          ))}
        </g>
        <path d="M76 8C46 26 10 30 -16 20" fill="none" stroke={CONTORNO} strokeWidth="5" strokeLinecap="round" />
        <path d={dentes(68, 10, 8, 1, 9)} fill="#fff" stroke={CONTORNO} strokeWidth="1.8" strokeLinejoin="round" />
        <path d={dentes(62, 4, 28, -1, 8)} fill="#fff" stroke={CONTORNO} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="36" cy="-16" r="13" fill="#ffd23f" stroke={CONTORNO} strokeWidth="3.5" />
        <circle cx="39" cy="-16" r="6" fill={CONTORNO} />
        <circle cx="36" cy="-20" r="2.2" fill="#fff" />
      </g>
    </svg>
  )
}

/** Peixe-víbora, cheio de presas e luzinhas. Olha para a direita. */
export function Viperfish() {
  return (
    <svg viewBox="-106 -50 212 100" width="212" height="100" aria-hidden="true">
      <defs>
        <Vert nome="viper" de="#27527f" ate="#0f2240" />
      </defs>
      <g>
        {ondula(4, 5)}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-8 -70 0;8 -70 0;-8 -70 0" dur="0.9s" repeatCount="indefinite" />
          <Forma>
            <path d="M-62 0L-102 -26Q-92 0 -102 26Z" fill="#1c3a5e" />
          </Forma>
        </g>
        <Forma>
          <path d="M-20 -26L-2 -54L18 -26Z" fill="#1c3a5e" />
          <path d="M-70 0Q-30 -36 40 -28Q86 -22 98 4Q72 18 40 24Q-30 34 -70 0Z" fill="url(#viper)" />
        </Forma>
        <path d="M-40 -18Q0 -30 40 -22" stroke="#7fe6ff" strokeOpacity=".4" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M98 4Q72 14 40 16" stroke={CONTORNO} strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M92 2l5 26l5 -24ZM78 6l4 28l5 -26ZM64 8l3 26l5 -24Z" fill="#fff" stroke={CONTORNO} strokeWidth="2" strokeLinejoin="round" />
        <path d="M88 -2l4 -22l4 22ZM74 -6l4 -20l4 20Z" fill="#fff" stroke={CONTORNO} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="60" cy="-9" r="10" fill="#ff6a3a" stroke={CONTORNO} strokeWidth="3" />
        <circle cx="62" cy="-9" r="4.4" fill={CONTORNO} />
        <circle cx="60" cy="-12" r="1.8" fill="#fff" />
        {[-44, -30, -16, -2, 12, 26, 40].map((x, i) => (
          <circle key={x} cx={x} cy={13 - Math.abs(x) * 0.03} r="2.6" fill="#7fe6ff">
            <animate attributeName="opacity" values="1;.2;1" dur="1.4s" begin={`-${i * 0.25}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  )
}

/** Polvo-dumbo fofinho, batendo as orelhinhas. */
export function Dumbo() {
  return (
    <svg viewBox="-70 -60 140 130" width="140" height="130" aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id="dumbo" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffe3f0" />
          <stop offset="1" stopColor="#ff9ec7" />
        </radialGradient>
      </defs>
      <g>
        {ondula(5, 14)}
        <ellipse cy="10" rx="70" ry="60" fill="#ff9ec7" opacity=".14">
          <animate attributeName="opacity" values=".08;.22;.08" dur="3s" repeatCount="indefinite" />
        </ellipse>
        {[-1, 1].map((l) => (
          <g key={l}>
            <animateTransform attributeName="transform" type="rotate" values={`${l * -10} ${l * 30} -10;${l * 14} ${l * 30} -10;${l * -10} ${l * 30} -10`} dur="1.1s" repeatCount="indefinite" />
            <Forma>
              <path d={`M${l * 30} -16Q${l * 64} -40 ${l * 66} -6Q${l * 62} 12 ${l * 32} 4Z`} fill="#ffb3d1" />
            </Forma>
          </g>
        ))}
        <path d="M-30 34Q-34 56 -24 62Q-16 52 -8 62Q0 52 8 62Q16 52 24 62Q34 56 30 34Z" fill="#ff9ec7" stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round" />
        <Forma>
          <path d="M-34 36C-46 -10 -26 -36 0 -36C26 -36 46 -10 34 36Q0 48 -34 36Z" fill="url(#dumbo)" />
        </Forma>
        <path d="M-22 -18Q-14 -30 0 -30" stroke="#fff" strokeOpacity=".7" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[-1, 1].map((l) => (
          <g key={l}>
            <circle cx={l * 15} cy="2" r="7.5" fill="#fff" stroke={CONTORNO} strokeWidth="2.8" />
            <circle cx={l * 15.6} cy="2.4" r="3.6" fill={CONTORNO} />
            <circle cx={l * 14} cy="0" r="1.2" fill="#fff" />
          </g>
        ))}
        <path d="M-5 16Q0 20 5 16" stroke={CONTORNO} strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

const braco = (x: number, len: number, a: number) =>
  `M${x} 150C${x + a} ${150 + len * 0.3} ${x - a} ${150 + len * 0.6} ${x + a * 0.6} ${150 + len}`

/** Lula gigante, de cabeça pra cima, com os braços balançando. */
export function LulaGigante() {
  const bracos = [-34, -24, -12, 0, 12, 24, 34].map((x, i) => ({ x, len: 190 + (i % 3) * 30, a: 18 + (i % 2) * 8 }))
  return (
    <svg viewBox="-200 -70 400 580" width="400" height="580" aria-hidden="true" className="overflow-visible">
      <defs>
        <linearGradient id="lula" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a0204e" />
          <stop offset=".6" stopColor="#d23c70" />
          <stop offset="1" stopColor="#f0709c" />
        </linearGradient>
        <radialGradient id="olhoLula">
          <stop offset="0" stopColor="#fff6a8" />
          <stop offset="1" stopColor="#ffc42e" />
        </radialGradient>
      </defs>
      <g>
        {ondula(9, 22)}
        {bracos.map((b, i) => (
          <g key={b.x} fill="none" strokeLinecap="round">
            <path d={braco(b.x * 1.1, b.len, b.a)} stroke={CONTORNO} strokeWidth="19">
              <animate attributeName="d" values={`${braco(b.x * 1.1, b.len, b.a)};${braco(b.x * 1.1, b.len, -b.a)};${braco(b.x * 1.1, b.len, b.a)}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            </path>
            <path d={braco(b.x * 1.1, b.len, b.a)} stroke="#c2305f" strokeWidth="11">
              <animate attributeName="d" values={`${braco(b.x * 1.1, b.len, b.a)};${braco(b.x * 1.1, b.len, -b.a)};${braco(b.x * 1.1, b.len, b.a)}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            </path>
            <path d={braco(b.x * 1.1, b.len, b.a)} stroke="#ffc2d6" strokeWidth="3.5" strokeDasharray="1 9" opacity=".8">
              <animate attributeName="d" values={`${braco(b.x * 1.1, b.len, b.a)};${braco(b.x * 1.1, b.len, -b.a)};${braco(b.x * 1.1, b.len, b.a)}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}
        {[-1, 1].map((l) => {
          const d1 = `M${l * 14} 150C${l * 60} 260 ${l * 10} 340 ${l * 70} 440`
          const d2 = `M${l * 14} 150C${l * 10} 260 ${l * 70} 340 ${l * 20} 440`
          return (
            <g key={l} fill="none" strokeLinecap="round">
              <path d={d1} stroke={CONTORNO} strokeWidth="14">
                <animate attributeName="d" values={`${d1};${d2};${d1}`} dur="4.4s" repeatCount="indefinite" />
              </path>
              <path d={d1} stroke="#e0407a" strokeWidth="7">
                <animate attributeName="d" values={`${d1};${d2};${d1}`} dur="4.4s" repeatCount="indefinite" />
              </path>
            </g>
          )
        })}
        <Forma>
          <path d="M-34 -30L-86 -56L-44 24Z" fill="#a82452" />
          <path d="M34 -30L86 -56L44 24Z" fill="#a82452" />
          <path d="M0 -66C48 -44 60 40 34 128L-34 128C-60 40 -48 -44 0 -66Z" fill="url(#lula)" />
          <ellipse cy="140" rx="52" ry="40" fill="#e0527f" />
        </Forma>
        <path d="M-26 -30C-40 10 -38 50 -26 96" stroke="#fff" strokeOpacity=".3" strokeWidth="7" fill="none" strokeLinecap="round" />
        <g fill="#7a1638" opacity=".5">
          {[
            [10, 0],
            [-8, 30],
            [14, 56],
            [-12, 84],
            [4, 106],
          ].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="5" />
          ))}
        </g>
        {[-1, 1].map((l) => (
          <g key={l}>
            <circle cx={l * 56} cy="138" r="30" fill="url(#olhoLula)" stroke={CONTORNO} strokeWidth="5" />
            <circle cx={l * 58} cy="140" r="16" fill={CONTORNO} />
            <circle cx={l * 52} cy="132" r="5" fill="#fff" />
          </g>
        ))}
        <path d="M-18 166Q0 178 18 166" stroke={CONTORNO} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

type Par = { x: string; y: string; e: number; cor: string; dur: number; ini: number; fenda?: boolean; lado?: 'esq' | 'dir' }

/** Pares de olhos que surgem e somem no escuro, nos cantos. */
export function OlhosNoEscuro({ pares }: { pares: Par[] }) {
  return (
    <>
      {pares.map((p, i) => (
        <svg
          key={i}
          viewBox="-44 -22 88 44"
          width={88 * p.e}
          height={44 * p.e}
          aria-hidden="true"
          className="absolute overflow-visible"
          style={{ left: p.lado === 'dir' ? undefined : p.x, right: p.lado === 'dir' ? p.x : undefined, top: p.y }}
        >
          <g opacity="0">
            <animate attributeName="opacity" values="0;0;1;1;1;0;0" keyTimes="0;.12;.22;.7;.8;.9;1" dur={`${p.dur}s`} begin={`-${p.ini}s`} repeatCount="indefinite" />
            {[-1, 1].map((l) => (
              <g key={l} transform={`translate(${l * 22} 0)`}>
                <ellipse rx="22" ry="17" fill={p.cor} opacity=".22" />
                <g>
                  <animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .06;1 1;1 1" keyTimes="0;.8;.84;.88;1" dur={`${3.6 + (i % 3)}s`} begin={`-${i}s`} repeatCount="indefinite" />
                  <ellipse rx="12" ry={p.fenda ? 10 : 12} fill={p.cor} />
                  {p.fenda ? <ellipse rx="2.8" ry="9.5" fill="#05030a" /> : <circle r="5" fill="#05030a" />}
                  <circle cx="-3.5" cy="-3.5" r="2.2" fill="#fff" opacity=".85" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      ))}
    </>
  )
}

/** Par de olhos gigantes brilhando na escuridão do fundo. */
export function OlhosMonstro() {
  return (
    <svg viewBox="-150 -80 300 160" width="300" height="160" aria-hidden="true" className="overflow-visible">
      <defs>
        <radialGradient id="cabecaMonstro">
          <stop offset="0" stopColor="#1a0f2a" />
          <stop offset="1" stopColor="#1a0f2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse rx="190" ry="110" fill="url(#cabecaMonstro)" />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 72} 0)`}>
          <ellipse rx="44" ry="34" fill="#ff7a1a" opacity=".25">
            <animate attributeName="opacity" values=".15;.4;.15" dur="3s" repeatCount="indefinite" />
          </ellipse>
          <g>
            <animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .08;1 1;1 1" keyTimes="0;.86;.9;.94;1" dur="6s" repeatCount="indefinite" />
            <ellipse rx="30" ry="22" fill="#ffb02e" stroke={CONTORNO} strokeWidth="4" />
            <ellipse rx="7" ry="20" fill={CONTORNO} />
            <circle cx="-10" cy="-8" r="4" fill="#fff" opacity=".8" />
          </g>
        </g>
      ))}
    </svg>
  )
}

/** Chaminé hidrotermal soltando fumaça, com vermes tubulares em volta. */
export function Chamine({ e = 1 }: { e?: number }) {
  return (
    <svg viewBox="-50 -150 100 160" width={100 * e} height={160 * e} aria-hidden="true" className="overflow-visible">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="0" cy="-96" r="9" fill="#4a3f56" opacity="0">
          <animateTransform attributeName="transform" type="translate" values="0 0;8 -110" dur="4s" begin={`-${i}s`} repeatCount="indefinite" />
          <animate attributeName="r" values="8;26" dur="4s" begin={`-${i}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values=".8;0" dur="4s" begin={`-${i}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <Forma>
        <path d="M-30 8L-17 -88Q0 -100 17 -88L30 8Z" fill="#2c2233" />
      </Forma>
      <ellipse cy="-92" rx="15" ry="6" fill="#ff7a1a" />
      <path d="M-14 -70L-18 -20M8 -60L12 -10" stroke="#ff7a1a" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      {[-44, -38, 36, 42].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 8L${x + (x < 0 ? 4 : -4)} -${34 + i * 4}`} stroke={CONTORNO} strokeWidth="9" strokeLinecap="round" />
          <path d={`M${x} 8L${x + (x < 0 ? 4 : -4)} -${34 + i * 4}`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <circle cx={x + (x < 0 ? 4 : -4)} cy={-(34 + i * 4)} r="4.5" fill="#ff2e5a" stroke={CONTORNO} strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}
