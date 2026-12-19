import { servicos } from '../data/conteudo'
import { degradeCss } from '../lib/gradiente'
import { IconeLoja, IconePainel, IconeSite } from './Icones'
import FundoSolo from './camadas/FundoSolo'

const ICONES = [IconeSite, IconeLoja, IconePainel]
const CORES = ['#2de2e6', '#ff2e88', '#ffd23f']

const FUNDO = degradeCss(['#4a2e1c', '#3b2416', '#2b1a10', '#1f130c', '#150d0a'])

export default function Servicos() {
  return (
    <section
      id="servicos"
      data-camada="solo"
      className="relative overflow-hidden"
      style={{ backgroundImage: FUNDO }}
    >
      <FundoSolo />
      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-28 pt-28">
        <h2 className="text-5xl">O que eu faço</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7">
          {servicos.map((s, i) => {
            const Icone = ICONES[i]
            return (
            <div key={s.titulo} className={`revela flex flex-col gap-3 border-2 bg-[#140b06]/85 p-7 ${s.classes}`}>
              <div className="mb-1 w-fit motion-safe:animate-[bob_4s_ease-in-out_infinite]">
                <Icone cor={CORES[i]} />
              </div>
              <h3 className="font-pixel text-[34px] leading-none">{s.titulo}</h3>
              <p className="leading-relaxed text-[#e6d8c8]">{s.texto}</p>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
