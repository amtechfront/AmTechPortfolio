import { useEffect, useState } from 'react'
import { palavras } from '../data/conteudo'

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
    <section className="relative z-10 mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 pb-20 pt-10">
      <div className="flex min-w-0 max-w-[900px] flex-col items-start gap-7">
        <h1 className="text-[clamp(52px,8vw,104px)] leading-[.95] motion-safe:animate-titulo">
          SUA LOJA NO AR
          <br />
          <span key={palavra} className="text-ciano motion-safe:animate-[entra_.5s_ease-out_both]">
            {palavra}
          </span>
        </h1>
        <p className="max-w-[600px] text-[22px] leading-normal text-[#d9ccf5] motion-safe:animate-entra-1">
          Faço sites e lojas virtuais, do catálogo ao pedido, com painel para você acompanhar tudo.
        </p>
        <a
          href="#contato"
          className="inline-block bg-ouro px-9 py-4 font-pixel text-[30px] text-noite no-underline shadow-[8px_8px_0_#ff2e88] motion-safe:animate-botao"
        >
          ▶ APERTE START
        </a>
      </div>
    </section>
  )
}
