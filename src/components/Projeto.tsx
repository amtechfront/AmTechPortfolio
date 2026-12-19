import { smokeshop } from '../data/conteudo'
import { degradeCss } from '../lib/gradiente'
import FundoCaverna from './camadas/FundoCaverna'

const FUNDO = degradeCss(['#150d0a', '#1a1030', '#171a3a', '#0f1a33', '#0a1120'])

export default function Projeto() {
  return (
    <section
      id="projetos"
      data-camada="caverna"
      className="relative overflow-hidden"
      style={{ backgroundImage: FUNDO }}
    >
      <FundoCaverna />
      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-40 pt-40">
      <h2 className="revela text-5xl">No ar agora</h2>
      <div className="revela overflow-hidden border-2 border-[#f5c518] bg-[#141c12]">
        <div className="flex h-3">
          <div className="flex-1 bg-[#1f9d55]" />
          <div className="flex-1 bg-[#f5c518]" />
          <div className="flex-1 bg-[#e5383b]" />
        </div>
        <div className="flex flex-wrap items-center gap-10 px-7 py-10">
          <div className="flex flex-[1_1_320px] flex-col items-start gap-5">
            <h3 className="font-pixel text-[56px] leading-none text-[#f5c518]">{smokeshop.nome}</h3>
            <p className="text-lg leading-relaxed text-[#d5dccd]">{smokeshop.texto}</p>
            <p className="leading-loose text-[#d5dccd]">{smokeshop.recursos}</p>
            <a
              href={smokeshop.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#f5c518] px-6 py-3.5 font-bold text-[#f5c518] no-underline transition-transform hover:-translate-y-1 hover:scale-105"
            >
              Abrir a loja ↗
            </a>
          </div>
          <div aria-hidden="true" className="flex flex-[1_1_300px] justify-center">
            <div
              className="flex h-60 w-60 -rotate-[8deg] items-center justify-center rounded-full motion-safe:animate-roda"
              style={{
                background: 'repeating-radial-gradient(circle,#1f9d55 0 16px,#f5c518 16px 32px,#e5383b 32px 48px)',
              }}
            >
              <span className="rounded-xl bg-[#141c12] px-4 py-3 font-pixel text-[26px] font-extrabold">
                SMOKESHOP
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
