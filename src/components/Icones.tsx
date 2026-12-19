import { CONTORNO } from '../lib/estilo'
import { Forma } from './Desenho'

type Props = { cor: string }

const base = { viewBox: '0 0 100 100', width: 88, height: 88, 'aria-hidden': true } as const

/** Janela de navegador com sol e montanhas. */
export function IconeSite({ cor }: Props) {
  return (
    <svg {...base}>
      <Forma>
        <rect x="8" y="16" width="84" height="68" rx="9" fill="#f4f0ff" />
        <path d="M8 25a9 9 0 0 1 9-9H83a9 9 0 0 1 9 9V36H8Z" fill={cor} />
        <path d="M14 84V64L36 48L52 62L68 44L86 60V84Z" fill="#160b2e" />
      </Forma>
      <circle cx="68" cy="52" r="9" fill="#ffd23f" stroke={CONTORNO} strokeWidth="3.5" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={19 + i * 9} cy="26" r="2.6" fill="#fff" />
      ))}
      <path d="M14 22H20" stroke="#fff" strokeOpacity="0" />
      <path d="M16 42H44" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".9" />
    </svg>
  )
}

/** Sacola de compras com carinha. */
export function IconeLoja({ cor }: Props) {
  return (
    <svg {...base}>
      <path d="M34 36V28a16 16 0 0 1 32 0V36" fill="none" stroke={CONTORNO} strokeWidth="13" strokeLinecap="round" />
      <path d="M34 36V28a16 16 0 0 1 32 0V36" fill="none" stroke="#f4f0ff" strokeWidth="6" strokeLinecap="round" />
      <Forma>
        <path d="M18 34H82L88 86H12Z" fill={cor} />
      </Forma>
      <path d="M24 42L22 62" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
      <g fill={CONTORNO}>
        <circle cx="40" cy="58" r="4" />
        <circle cx="60" cy="58" r="4" />
      </g>
      <path d="M38 70Q50 82 62 70" stroke={CONTORNO} strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

/** Painel com gráfico de barras subindo. */
export function IconePainel({ cor }: Props) {
  return (
    <svg {...base}>
      <Forma>
        <rect x="8" y="14" width="84" height="72" rx="10" fill="#f4f0ff" />
        <rect x="20" y="54" width="14" height="24" rx="3" fill="#2de2e6" />
        <rect x="42" y="42" width="14" height="36" rx="3" fill={cor} />
        <rect x="64" y="28" width="14" height="50" rx="3" fill="#ff2e88" />
      </Forma>
      <path d="M18 40L40 30L54 36L80 18" stroke={CONTORNO} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 40L40 30L54 36L80 18" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="18" r="5" fill="#ffd23f" stroke={CONTORNO} strokeWidth="3" />
    </svg>
  )
}
