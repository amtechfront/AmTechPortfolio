import { servicos } from '../data/conteudo'

const ICONE: Record<string, { cor: string; sombra: string }> = {
  Sites: { cor: '#2de2e6', sombra: '#2de2e6' },
  'Lojas virtuais': { cor: '#ff2e88', sombra: '#ff2e88' },
  'Painel admin': { cor: '#ffd23f', sombra: '#ffd23f' },
}

export default function Servicos() {
  return (
    <section id="servicos" className="relative mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pt-24 pb-32">
      <div className="flex flex-col items-center gap-4 mb-10">
        <h2 className="texto-degrade w-fit text-[clamp(40px,8vw,80px)] font-pixel leading-none drop-shadow-[8px_8px_0_#160b2e]">
          O que eu faço
        </h2>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-7">
        {servicos.map((s) => {
          const icone = ICONE[s.titulo]
          return (
            <div key={s.titulo} className="revela borda-giratoria card-servico">
              <div className="sombra-canto" />
              <div className="relative z-10 flex h-[56px] w-[56px] flex-shrink-0 items-center justify-center rounded-[14px] font-pixel text-[30px] mb-3" style={{ background: icone.cor, color: '#160b2e', boxShadow: `8px 8px 0 ${icone.sombra}` }}>
                {s.titulo === 'Sites' ? '☁' : s.titulo === 'Lojas virtuais' ? '🛒' : '🎮'}
              </div>
              <h3 className="font-pixel text-[34px] leading-none">{s.titulo}</h3>
              <p className="leading-relaxed text-[#d9ccf5]/95">{s.texto}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
