type Forma = 'triangulo' | 'anel' | 'mais' | 'zigue' | 'losango' | 'pontos'

const FORMAS: { tipo: Forma; x: number; y: number; t: number; cor: string; atraso: number; dur: number }[] = [
  { tipo: 'triangulo', x: 6, y: 4, t: 70, cor: '#2de2e6', atraso: 0, dur: 9 },
  { tipo: 'anel', x: 88, y: 7, t: 90, cor: '#ff2e88', atraso: 2, dur: 11 },
  { tipo: 'mais', x: 46, y: 3, t: 38, cor: '#ffd23f', atraso: 1, dur: 8 },
  { tipo: 'zigue', x: 78, y: 19, t: 110, cor: '#2de2e6', atraso: 3, dur: 10 },
  { tipo: 'losango', x: 4, y: 24, t: 54, cor: '#ffd23f', atraso: 4, dur: 12 },
  { tipo: 'pontos', x: 90, y: 40, t: 90, cor: '#ff2e88', atraso: 1, dur: 9 },
  { tipo: 'triangulo', x: 92, y: 55, t: 60, cor: '#ffd23f', atraso: 5, dur: 10 },
  { tipo: 'anel', x: 3, y: 48, t: 70, cor: '#2de2e6', atraso: 2, dur: 13 },
  { tipo: 'mais', x: 12, y: 66, t: 34, cor: '#ff2e88', atraso: 0, dur: 8 },
  { tipo: 'zigue', x: 85, y: 72, t: 100, cor: '#ffd23f', atraso: 3, dur: 11 },
  { tipo: 'losango', x: 50, y: 78, t: 46, cor: '#2de2e6', atraso: 6, dur: 9 },
  { tipo: 'pontos', x: 5, y: 85, t: 80, cor: '#ffd23f', atraso: 2, dur: 12 },
]

function Desenho({ tipo, cor }: { tipo: Forma; cor: string }) {
  const traco = { stroke: cor, strokeWidth: 4, fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round' } as const
  switch (tipo) {
    case 'triangulo':
      return <polygon points="50,12 90,84 10,84" {...traco} />
    case 'anel':
      return <circle cx="50" cy="50" r="38" {...traco} strokeDasharray="14 10" />
    case 'mais':
      return <path d="M50 10V90M10 50H90" {...traco} />
    case 'zigue':
      return <path d="M5 60L25 30L45 60L65 30L85 60L100 40" {...traco} />
    case 'losango':
      return <polygon points="50,8 92,50 50,92 8,50" fill={cor} fillOpacity=".25" stroke={cor} strokeWidth="4" />
    case 'pontos':
      return (
        <g fill={cor}>
          {[0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => <circle key={`${i}${j}`} cx={14 + i * 24} cy={14 + j * 24} r="4" />))}
        </g>
      )
  }
}

/** Formas geométricas dos anos 80 flutuando atrás do conteúdo, da página inteira. */
export default function Fundo() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {FORMAS.map((f, i) => (
        <svg
          key={i}
          viewBox="0 0 100 100"
          width={f.t}
          height={f.t}
          className="absolute opacity-50 motion-safe:animate-flutua"
          style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `-${f.atraso}s`, animationDuration: `${f.dur}s` }}
        >
          <Desenho tipo={f.tipo} cor={f.cor} />
        </svg>
      ))}
    </div>
  )
}
