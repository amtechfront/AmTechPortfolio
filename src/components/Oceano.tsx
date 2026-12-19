/** Camada 2 — Oceano: tons de azul e ciano, raios de luz, bolhas e criaturas marinhas ("bicho doido"). */
import CriaturasMarinhas from './CriaturasMarinhas'

export default function Oceano() {
  return (
    <section
      id="oceano"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 pt-20 pb-32 bg-[radial-gradient(circle_at_30%_20%,#14274a_0%,#0b1833_45%,#050a17_100%)] overflow-hidden"
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Raios de luz que descem da superfície */}
        <div
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[140px] h-[200px] rounded-[50%_50%_0_0] bg-[linear-gradient(to_bottom,rgba(45,226,230,.35),transparent)] animate-flutua"
          style={{ animationDelay: '0s', animationDuration: '6s' }}
        />
        <div
          className="absolute top-[5%] left-[18%] -translate-x-1/2 w-[110px] h-[160px] rounded-[50%_50%_0_0] bg-[linear-gradient(to_bottom,rgba(45,226,230,.35),transparent)] animate-flutua"
          style={{ animationDelay: '2s', animationDuration: '8s', transform: 'rotate(10deg)' }}
        />
        <div
          className="absolute top-[12%] left-[82%] -translate-x-1/2 w-[170px] h-[220px] rounded-[50%_50%_0_0] bg-[linear-gradient(to_bottom,rgba(45,226,230,.35),transparent)] animate-flutua"
          style={{ animationDelay: '4s', animationDuration: '7s', transform: 'rotate(-12deg)' }}
        />
        {/* Bolhas subindo */}
        <div className="absolute left-[10%] w-[70px] h-[70px] rounded-full bg-white/10 animate-subir" style={{ animationDelay: '0s' }} />
        <div className="absolute left-[50%] w-[110px] h-[110px] rounded-full bg-white/10 animate-subir" style={{ animationDelay: '4s' }} />
        <div className="absolute left-[88%] w-[55px] h-[55px] rounded-full bg-white/10 animate-subir" style={{ animationDelay: '8s' }} />
      </div>

      <CriaturasMarinhas />

      <div className="relative z-10 max-w-[700px] text-center">
        <h2 className="texto-degrade-2 text-[clamp(40px,8vw,80px)] leading-none drop-shadow-[0_0_20px_rgba(45,226,230,.5)] mb-3">
          Da superfície ao fundo do mar
        </h2>
        <p className="max-w-[620px] mx-auto text-[clamp(18px,2vw,22px)] leading-[1.7] text-[#bcd4ee]/90">
          A AmTech leva sua presença online a qualquer profundidade. Sites rápidos, lojas com pagamento integrado e um painel onde você acompanha cada pedaço do negócio — sem mistério, sem jargão.
        </p>
      </div>
    </section>
  )
}
