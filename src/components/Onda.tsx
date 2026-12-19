const PERIODO = 240
const caminho = (base: number, amp: number) =>
  `M0 ${base} q${PERIODO / 4} -${amp} ${PERIODO / 2} 0` + ` t${PERIODO / 2} 0`.repeat(11) + ' V80 H0 Z'

/** Duas ondas deslizando em sentidos opostos, na cor do bloco que vem logo abaixo. */
export default function Onda({ cor }: { cor: string }) {
  return (
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-16 w-full">
      <path d={caminho(46, 34)} fill={cor} opacity=".45">
        <animateTransform attributeName="transform" type="translate" from={`-${PERIODO} 0`} to="0 0" dur="9s" repeatCount="indefinite" />
      </path>
      <path d={caminho(56, 26)} fill={cor}>
        <animateTransform attributeName="transform" type="translate" from="0 0" to={`-${PERIODO} 0`} dur="6s" repeatCount="indefinite" />
      </path>
    </svg>
  )
}
