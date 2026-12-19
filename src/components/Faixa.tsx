import { faixa } from '../data/conteudo'

const SERRA = `M0 12${Array.from({ length: 60 }, (_, i) => `L${i * 20 + 10} 0L${i * 20 + 20} 12`).join('')}V12H0Z`

/** Faixa amarela com os serviços rolando sem parar. */
export default function Faixa() {
  return (
    <div className="relative z-10">
      <svg viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true" className="absolute -top-3 left-0 h-3 w-full">
        <path d={SERRA} fill="#ffd23f" />
      </svg>
      <div className="overflow-hidden bg-ouro py-4 font-pixel text-[26px] text-noite">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((g) => (
          <div key={g} aria-hidden={g === 1} className="flex shrink-0 items-center gap-10 pr-10">
            {faixa.map((item) => (
              <span key={item} className="flex items-center gap-10">
                {item}
                <span aria-hidden="true" className="text-[14px]">
                  ■
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
      </div>
      <svg viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-3 left-0 h-3 w-full -scale-y-100">
        <path d={SERRA} fill="#ffd23f" />
      </svg>
    </div>
  )
}
