import { CicloDiaNoite } from '../lib/ciclo'

const HORIZONTE = 300
const FUNDO = 460
const ALTURA = FUNDO - HORIZONTE

/** Faixas em perspectiva que correm na direção de quem olha. */
function Faixas({ x1, x2, cor }: { x1: number; x2: number; cor: string }) {
  const X = (x: number, y: number) => 600 + (x * (y - HORIZONTE)) / ALTURA
  return (
    <>
      {[0, 1, 2].map((k) => {
        const quadros = [0, 0.25, 0.5, 0.75, 1].map((f) => {
          const t = (k + f) / 3
          const y1 = HORIZONTE + ALTURA * t * t
          const y2 = HORIZONTE + ALTURA * Math.min(1, (t + 0.14) ** 2)
          return `${X(x1, y1).toFixed(0)},${y1.toFixed(0)} ${X(x2, y1).toFixed(0)},${y1.toFixed(0)} ${X(x2, y2).toFixed(0)},${y2.toFixed(0)} ${X(x1, y2).toFixed(0)},${y2.toFixed(0)}`
        })
        return (
          <polygon key={k} fill={cor} points={quadros[0]}>
            <animate attributeName="points" values={quadros.join(';')} dur="0.5s" repeatCount="indefinite" />
          </polygon>
        )
      })}
    </>
  )
}

const RAIOS = Array.from({ length: 17 }, (_, i) => -600 + i * 150)
const LINHAS = [0, 1, 2, 3]

export default function Estrada() {
  return (
    <>
      <rect y={HORIZONTE} width="1200" height={ALTURA} fill="#0d0620">
        <CicloDiaNoite attr="fill" dia="#3f8f6a" noite="#0d0620" />
      </rect>

      <g stroke="#ff2e88" strokeWidth="2">
        {RAIOS.map((x) => (
          <line key={x} x1="600" y1={HORIZONTE} x2={x} y2={FUNDO} />
        ))}
        {LINHAS.map((k) => (
          <line key={k} x1="0" x2="1200" y1={HORIZONTE} y2={HORIZONTE}>
            {['y1', 'y2'].map((a) => (
              <animate
                key={a}
                attributeName={a}
                values="300;318;350;395;460"
                dur="2s"
                begin={`-${k * 0.5}s`}
                repeatCount="indefinite"
              />
            ))}
          </line>
        ))}
      </g>
      <line y1={HORIZONTE} x2="1200" y2={HORIZONTE} stroke="#2de2e6" strokeWidth="4" />

      <polygon points="600,300 1020,460 180,460" fill="#2b2740">
        <CicloDiaNoite attr="fill" dia="#6b6690" noite="#2b2740" />
      </polygon>
      <polygon points="600,300 180,460 130,460" fill="#f4f4f0" />
      <polygon points="600,300 1070,460 1020,460" fill="#f4f4f0" />
      <Faixas x1={-470} x2={-420} cor="#e5383b" />
      <Faixas x1={420} x2={470} cor="#e5383b" />
      <Faixas x1={-9} x2={9} cor="#ffd23f" />
    </>
  )
}
