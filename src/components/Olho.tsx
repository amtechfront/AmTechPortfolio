type Props = {
  id: string
  largura: number
  comAtomo?: boolean
  className?: string
}

const ABERTO = 'M74 104Q100 82 126 104Q100 126 74 104Z'
const FECHADO = 'M74 104Q100 103 126 104Q100 105 74 104Z'
const ORBITAS = [
  { giro: 0, dur: '3s', cor: '#2de2e6' },
  { giro: 60, dur: '4s', cor: '#ff2e88' },
  { giro: 120, dur: '5s', cor: '#ffd23f' },
]
const ELIPSE = 'M8 100a92 32 0 1 0 184 0a92 32 0 1 0-184 0'

function Piscar() {
  return (
    <animate
      attributeName="d"
      dur="4s"
      repeatCount="indefinite"
      keyTimes="0;.9;.94;.98;1"
      values={`${ABERTO};${ABERTO};${FECHADO};${ABERTO};${ABERTO}`}
    />
  )
}

export default function Olho({ id, largura, comAtomo = false, className }: Props) {
  return (
    <svg
      viewBox={comAtomo ? '0 0 200 200' : '60 78 80 52'}
      width={largura}
      className={className}
      style={{ maxWidth: '100%', overflow: 'visible' }}
      role="img"
      aria-label={comAtomo ? 'Marca AmTech: olho dentro de um átomo' : 'Marca AmTech: um olho'}
    >
      {comAtomo &&
        ORBITAS.map((o) => (
          <g key={o.giro} transform={`rotate(${o.giro} 100 100)`}>
            <path d={ELIPSE} fill="none" stroke={o.cor} strokeWidth="1.5" opacity=".55" />
            <circle r="6" fill={o.cor}>
              <animateMotion dur={o.dur} repeatCount="indefinite" path={ELIPSE} />
            </circle>
          </g>
        ))}
      <clipPath id={id}>
        <path d={ABERTO}>
          <Piscar />
        </path>
      </clipPath>
      <path d={ABERTO} fill="#e9e4f5">
        <Piscar />
      </path>
      <g clipPath={`url(#${id})`}>
        <g>
          <circle cx="100" cy="104" r="9" fill="#2de2e6" />
          <circle cx="100" cy="104" r="4" fill="#160b2e" />
          <animateTransform
            attributeName="transform"
            type="translate"
            dur="6s"
            repeatCount="indefinite"
            values="0 0;0 0;-8 0;-8 0;8 0;8 0;0 0"
            keyTimes="0;.2;.3;.5;.6;.8;1"
          />
        </g>
      </g>
    </svg>
  )
}
