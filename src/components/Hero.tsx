import { useEffect, useState } from 'react'
import { palavras } from '../data/conteudo'
import Olho from './Olho'

const ESTRELAS = Array.from({ length: 45 }, (_, i) => ({
  x: (i * 197) % 100,
  y: (i * 83) % 100,
  r: 0.5 + (i % 3),
  dur: 2 + (i % 3),
  atraso: i % 5,
}))

const PLANETAS = [
  { x: '8%', y: '12%', w: '260px', h: '260px', cor: '#1a1048', delay: '0s', borda: 'rgba(45,226,230,.35)' },
  { x: '12%', y: '78%', w: '420px', h: '420px', cor: '#7a2a80', delay: '2s', borda: 'rgba(255,46,136,.4)' },
] as const

function usePalavra() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % palavras.length), 2800)
    return () => clearInterval(id)
  }, [])
  return palavras[i]
}

export default function Hero() {
  const palavra = usePalavra()
  return (
    <section id="hero" className="relative z-10 mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 pb-24 pt-12 min-h-[100svh]">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {ESTRELAS.map((e) => (
          <span
            key={e.x + e.y}
            aria-hidden="true"
            className="absolute rounded-full bg-white"
            style={{
              left: `${e.x}%`,
              top: `${e.y}%`,
              width: `${e.r}px`,
              height: `${e.r}px`,
              opacity: 0.3 + Math.random() * 0.7,
              animation: `brilha ${e.dur}s ease-in-out infinite`,
              animationDelay: `${e.atraso}s`,
            }}
          />
        ))}
        {PLANETAS.map((p) => (
          <div
            key={p.x}
            aria-hidden="true"
            className="absolute rounded-full animate-flutua"
            style={{
              left: p.x,
              top: p.y,
              width: p.w,
              height: p.h,
              animationDelay: p.delay,
              background: `conic-gradient(from 0deg, ${p.cor}, #2de2e6, ${p.cor})`,
              border: `2px solid ${p.borda}`,
              boxShadow: `inset 0 0 60px ${p.borda}`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex min-w-0 flex-[1_1_440px] flex-col items-start gap-7">
        <h1 className="texto-degrade text-[clamp(52px,8vw,108px)] leading-[.95] animate-titulo block">
          <span className="texto-degrade block">SUA LOJA NO AR</span>
          <span key={palavra} className="texto-degrade-2 block animate-[entra_0.5s_ease-out_both]">
            {palavra}
          </span>
        </h1>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#d9ccf5] animate-entra-1">
          Faço sites e lojas virtuais, do catálogo ao pedido, com painel para você acompanhar tudo.
        </p>
        <a
          href="#contato"
          className="cta animate-botao"
        >
          ▶ APERTE START
        </a>
      </div>

      <div className="relative z-10 flex flex-[1_1_320px] justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 m-auto h-72 w-72 rounded-full bg-[radial-gradient(circle,#ff2e88_0%,#7a2a80_35%,transparent_70%)] opacity-50 blur-2xl animate-halo"
        />
        <div className="relative">
          <Olho id="olho-hero" largura={320} className="animate-flutua" />
        </div>
      </div>
    </section>
  )
}
