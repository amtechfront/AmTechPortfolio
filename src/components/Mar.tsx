import { rnd } from '../lib/aleatorio'
import { CicloDiaNoite } from '../lib/ciclo'
import { paradas } from '../lib/gradiente'
import { H, HORIZONTE, altura, opac, proj, quadros } from '../lib/perspectiva'

const PASSO = 2.4
const DUR = 2.6 // segundos para uma marca andar um passo

const AGUA_NOITE = ['#b8407a', '#6a2478', '#2a1456', '#120a30', '#0a0620']
const AGUA_DIA = ['#ffe3c8', '#9fd6ee', '#4aa0d8', '#2b72b8', '#1d5593']

function Degrade({ id, cores }: { id: string; cores: string[] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {paradas(cores).map((p) => (
        <stop key={p.offset} offset={p.offset} stopColor={p.cor} />
      ))}
    </linearGradient>
  )
}

/** Linhas de ondulação que correm na direção de quem olha. */
function Ondulacao({ d0 }: { d0: number }) {
  const q = quadros(d0, PASSO, 14, (d) => ({
    y: (HORIZONTE + H / d).toFixed(1),
    o: (opac(d, 0.8, 0.55) * 0.28).toFixed(2),
    w: Math.max(1, 3 / d).toFixed(1),
  }))
  const ys = q.map((x) => x.y).join(';')
  return (
    <line x1="-400" x2="1600" y1={q[0].y} y2={q[0].y} stroke="#fff" opacity="0">
      <animate attributeName="y1" values={ys} dur={`${DUR}s`} repeatCount="indefinite" />
      <animate attributeName="y2" values={ys} dur={`${DUR}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values={q.map((x) => x.o).join(';')} dur={`${DUR}s`} repeatCount="indefinite" />
      <animate attributeName="stroke-width" values={q.map((x) => x.w).join(';')} dur={`${DUR}s`} repeatCount="indefinite" />
    </line>
  )
}

const BRILHOS = Array.from({ length: 70 }, (_, i) => ({
  xw: (rnd(i) - 0.5) * 11,
  dur: 3 + rnd(i + 40) * 2.5,
  ini: rnd(i + 80) * 6,
  cor: ['#ffffff', '#ffd23f', '#ff8fc0', '#2de2e6'][i % 4],
}))

/** Pontinho de luz na água, em forma de traço, que vem na direção da câmera. */
function Brilho({ xw, dur, ini, cor }: (typeof BRILHOS)[number]) {
  const q = quadros(26, 25.2, 26, (d) => {
    const [x, y] = proj(xw, d)
    const c = 40 / d
    return {
      x1: (x - c / 2).toFixed(1),
      x2: (x + c / 2).toFixed(1),
      y: y.toFixed(1),
      w: Math.max(0.8, 3.2 / d).toFixed(1),
      o: (opac(d, 1.2, 0.7, 16, 26) * 0.85).toFixed(2),
    }
  })
  const por = (k: 'x1' | 'x2' | 'y' | 'w' | 'o') => q.map((a) => a[k]).join(';')
  const t = { dur: `${dur}s`, begin: `-${ini}s`, repeatCount: 'indefinite' } as const
  return (
    <line x1={q[0].x1} x2={q[0].x2} y1={q[0].y} y2={q[0].y} stroke={cor} strokeLinecap="round" opacity="0">
      <animate attributeName="x1" values={por('x1')} {...t} />
      <animate attributeName="x2" values={por('x2')} {...t} />
      <animate attributeName="y1" values={por('y')} {...t} />
      <animate attributeName="y2" values={por('y')} {...t} />
      <animate attributeName="stroke-width" values={por('w')} {...t} />
      <animate attributeName="opacity" values={por('o')} {...t} />
    </line>
  )
}

const PARTICULAS = Array.from({ length: 30 }, (_, i) => ({
  xw: (i % 2 ? 1 : -1) * (0.3 + rnd(i + 200) * 4.5),
  hw: 0.1 + rnd(i + 250) * 1.6,
  r: 1.4 + rnd(i + 290) * 1.8,
  dur: 3.4 + rnd(i + 330) * 2.2,
  ini: rnd(i + 370) * 6,
  cor: ['#ffffff', '#2de2e6', '#ff8fc0', '#ffd23f'][i % 4],
}))

/** Partículas que nascem no horizonte e passam pelos lados, dando a sensação de seguir reto. */
function Particula({ xw, hw, r, dur, ini, cor }: (typeof PARTICULAS)[number]) {
  const q = quadros(26, 25.2, 24, (d) => {
    const [x, y] = proj(xw, d)
    return {
      x: x.toFixed(1),
      y: (y - altura(hw, d)).toFixed(1),
      r: Math.max(0.4, (r * 9) / d).toFixed(2),
      o: (opac(d, 1.3, 0.8, 16, 26) * 0.9).toFixed(2),
    }
  })
  const por = (k: 'x' | 'y' | 'r' | 'o') => q.map((a) => a[k]).join(';')
  const t = { dur: `${dur}s`, begin: `-${ini}s`, repeatCount: 'indefinite' } as const
  return (
    <circle cx={q[0].x} cy={q[0].y} r={q[0].r} fill={cor} opacity="0">
      <animate attributeName="cx" values={por('x')} {...t} />
      <animate attributeName="cy" values={por('y')} {...t} />
      <animate attributeName="r" values={por('r')} {...t} />
      <animate attributeName="opacity" values={por('o')} {...t} />
    </circle>
  )
}

const FAIXAS = Array.from({ length: 15 }, (_, k) => {
  const f = k / 14
  return { y: HORIZONTE + 2 + 150 * f ** 1.5, h: 2 + f * 5, w: 24 + f * f * 330, osc: 3 + f * 16, dur: 1.6 + (k % 4) * 0.35 }
})

/** Mar em linha reta até o horizonte, com reflexo do sol ou da lua e brilhos na água. */
export default function Mar() {
  return (
    <>
      <defs>
        <Degrade id="aguaNoite" cores={AGUA_NOITE} />
        <Degrade id="aguaDia" cores={AGUA_DIA} />
        <linearGradient id="neblina" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a4c" stopOpacity=".45" />
          <stop offset="1" stopColor="#ff8a4c" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="-400" y={HORIZONTE} width="2000" height="180" fill="url(#aguaNoite)" />
      <rect x="-400" y={HORIZONTE} width="2000" height="180" fill="url(#aguaDia)">
        <CicloDiaNoite attr="opacity" dia="1" noite="0" />
      </rect>

      {/* Reflexo do sol (dia) e da lua (noite) */}
      <g opacity="1">
        <CicloDiaNoite attr="opacity" dia="1" noite="0" />
        {FAIXAS.map((f, i) => (
          <rect key={i} x={600 - f.w / 2} y={f.y} width={f.w} height={f.h} rx={f.h / 2} fill={i % 2 ? '#ff8fc0' : '#ffd23f'} opacity={0.85 - i * 0.03}>
            <animate attributeName="x" values={`${600 - f.w / 2 - f.osc};${600 - f.w / 2 + f.osc};${600 - f.w / 2 - f.osc}`} dur={`${f.dur}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </g>
      <g opacity="0">
        <CicloDiaNoite attr="opacity" dia="0" noite="1" />
        {FAIXAS.map((f, i) => (
          <rect key={i} x={600 - f.w * 0.3} y={f.y} width={f.w * 0.6} height={f.h} rx={f.h / 2} fill="#f4f0ff" opacity={0.6 - i * 0.025}>
            <animate attributeName="x" values={`${600 - f.w * 0.3 - f.osc};${600 - f.w * 0.3 + f.osc};${600 - f.w * 0.3 - f.osc}`} dur={`${f.dur}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </g>

      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
        <Ondulacao key={k} d0={0.6 + PASSO * k} />
      ))}
      {BRILHOS.map((b, i) => (
        <Brilho key={i} {...b} />
      ))}
      {PARTICULAS.map((p, i) => (
        <Particula key={i} {...p} />
      ))}

      <rect x="-400" y="292" width="2000" height="95" fill="url(#neblina)" />
      <line x1="-400" y1={HORIZONTE} x2="1600" y2={HORIZONTE} stroke="#ffb7d5" strokeWidth="2.5" opacity=".85" />
    </>
  )
}
