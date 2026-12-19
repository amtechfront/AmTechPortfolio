/** Duração do dia inteiro (sol, lua e cores da terra), em segundos. */
export const CICLO = 60
export const TEMPOS = '0;.35;.5;.85;1'

type Props = { attr: string; dia: string | number; noite: string | number }

/** Anima um atributo SVG entre o valor do dia e o da noite. */
export function CicloDiaNoite({ attr, dia, noite }: Props) {
  return (
    <animate
      attributeName={attr}
      values={`${dia};${dia};${noite};${noite};${dia}`}
      keyTimes={TEMPOS}
      dur={`${CICLO}s`}
      repeatCount="indefinite"
    />
  )
}
