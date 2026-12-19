import { servicos } from '../data/conteudo'
import { CORES_MAR, degradeFatia } from '../lib/gradiente'
import { IconeLoja, IconePainel, IconeSite } from './Icones'
import FundoMar from './camadas/FundoMar'

const ICONES = [IconeSite, IconeLoja, IconePainel]
const CORES = ['#2de2e6', '#ff2e88', '#ffd23f']

const FUNDO = degradeFatia(CORES_MAR, 0, 0.36)

export default function Servicos() {
  return (
    <section
      id="servicos"
      data-camada="mar"
      className="relative overflow-hidden"
      style={{ backgroundImage: FUNDO }}
    >
      <FundoMar />
      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-[320px] pt-28">
        <h2 className="text-5xl">Sites e lojas virtuais em Chapecó (SC)</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7">
          {servicos.map((s, i) => {
            const Icone = ICONES[i]
            return (
            <div key={s.titulo} className={`revela flex flex-col gap-3 border-2 bg-[#03203f] p-7 ${s.classes}`}>
              <div className="mb-1 w-fit motion-safe:animate-[bob_4s_ease-in-out_infinite]">
                <Icone cor={CORES[i]} />
              </div>
              <h3 className="font-pixel text-[34px] leading-none">{s.titulo}</h3>
              <p className="leading-relaxed text-[#d7ecff]">{s.texto}</p>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
