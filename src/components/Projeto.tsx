import { smokeshop } from '../data/conteudo'

export default function Projeto() {
  return (
    <section id="projetos" className="relative mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pt-24 pb-32 bg-[radial-gradient(circle_at_50%_30%,#1b1040_0%,#120a33_45%,#0c0622_100%)] overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[6%] w-[140px] h-[200px] bg-[linear-gradient(to_bottom,#ff2e88,#4a1a6e)] clip-[polygon(50%_0%,0%_40%,40%_100%,60%_100%,100%_40%)] opacity-55 blur-[8px] animate-pulso" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[25%] right-[8%] w-[100px] h-[150px] bg-[linear-gradient(to_bottom,#2de2e6,#1a1048)] clip-[polygon(50%_0%,0%_40%,40%_100%,60%_100%,100%_40%)] opacity-55 blur-[8px] animate-pulso" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[12%] left-[14%] w-[120px] h-[170px] bg-[linear-gradient(to_bottom,#ffd23f,#7a2a80)] clip-[polygon(50%_0%,0%_40%,40%_100%,60%_100%,100%_40%)] opacity-55 blur-[8px] animate-pulso" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 mb-10">
        <h2 className="texto-degrade w-fit text-[clamp(40px,8vw,80px)] font-pixel leading-none drop-shadow-[8px_8px_0_#160b2e]">No ar agora</h2>
      </div>

      <div className="relative z-10 grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-26 pb-20">
        <article className="revela borda-giratoria p-[2px]">
          <div className="relative z-10 p-6 flex flex-col gap-4 border-2 border-ciano/35 rounded-[16px] bg-gradient-to-b from-ciano/5 to-noite/60">
            <div className="relative overflow-hidden rounded-[10px] h-[160px] bg-[#0a0622] border border-white/12">
              <div className="absolute right-12 bottom-10 font-pixel text-xs opacity-40 tracking-widest">SMOKESHOP</div>
            </div>
            <h3 className="font-pixel text-[30px] leading-none text-ouro">{smokeshop.nome}</h3>
            <p className="leading-relaxed text-[#d9ccf5]/90">{smokeshop.texto}</p>
            <span className="font-pixel text-xs text-ciano tracking-[1.5px]">{smokeshop.recursos}</span>
            <a
              href={smokeshop.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 border-2 border-ouro px-6 py-3 font-pixel text-[20px] font-bold text-ouro no-underline rounded-[8px] transition-transform duration-200 hover:-translate-y-1 hover:bg-ouro hover:text-noite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ciano"
            >
              Abrir a loja ↗
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
