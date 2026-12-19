import type { ReactNode } from 'react'
import { CONTORNO } from '../lib/estilo'

/** Membro/linha grossa com contorno escuro por baixo, estilo desenho animado. */
export function Linha({ d, cor, w = 14, contorno = 4 }: { d: string; cor: string; w?: number; contorno?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={CONTORNO} strokeWidth={w + contorno * 2} />
      <path d={d} stroke={cor} strokeWidth={w} />
    </g>
  )
}

/** Forma com preenchimento e contorno. */
export function Forma({ children }: { children: ReactNode }) {
  return (
    <g stroke={CONTORNO} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {children}
    </g>
  )
}

/** Brilho de quatro pontas que pulsa. */
export function Brilhinho({ x, y, s, cor, dur, ini }: { x: number; y: number; s: number; cor: string; dur: number; ini: number }) {
  return (
    <g transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`}>
      <g>
        <animateTransform attributeName="transform" type="scale" values=".3;1;.3" dur={`${dur}s`} begin={`-${ini}s`} repeatCount="indefinite" />
        <path
          transform={`scale(${s})`}
          d="M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z"
          fill={cor}
        />
      </g>
    </g>
  )
}
