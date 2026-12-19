import { faixa } from '../data/conteudo'

/** Faixa de degradê com os serviços rolando sem parar. */
export default function Faixa() {
  return (
    <div className="overflow-hidden bg-[linear-gradient(90deg,#ffd23f,#ff8fc0,#2de2e6,#ffd23f)] bg-[length:200%_100%] py-5 font-pixel text-[26px] font-extrabold text-noite motion-safe:animate-fluxo">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((g) => (
          <div key={g} aria-hidden={g === 1} className="flex shrink-0 items-center gap-12 pr-12">
            {faixa.map((item) => (
              <span key={item} className="flex items-center gap-12">
                {item}
                <span aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
