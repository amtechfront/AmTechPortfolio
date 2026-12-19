import { useEffect, useState } from 'react'

const CAMADAS = [
  { id: 'hero', label: 'Camada 1 — Espaço', cor: 'ciano' },
  { id: 'oceano', label: 'Camada 2 — Oceano', cor: 'ciano' },
  { id: 'servicos', label: 'Camada 3 — Superfície', cor: 'ouro' },
  { id: 'projetos', label: 'Camada 4 — Caverna', cor: 'rosa' },
  { id: 'contato', label: 'Camada 5 — Núcleo', cor: 'magma' },
] as const

export default function DepthIndicator() {
  const [ativa, setAtiva] = useState<{ id: string; label: string; cor: string } | null>(CAMADAS[0])
  const [prog, setProg] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting && e.intersectionRatio > 0.2)
        if (vis.length) {
          const alvo = vis[0].target as HTMLElement
          const camada = CAMADAS.find((c) => alvo.id === c.id)
          if (camada) setAtiva(camada)
        }
      },
      { rootMargin: '-10% 0% -60% 0%', threshold: [0.2, 0.5] }
    )
    document.querySelectorAll('section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onScroll = () => {
      const vh = window.innerHeight
      const scroll = window.scrollY
      const total = document.documentElement.scrollHeight - vh
      const p = total > 0 ? Math.min(100, Math.max(0, (scroll / total) * 100)) : 0
      setProg(p)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3 pointer-events-none hidden md:flex" aria-label="Indicador de profundidade da jornada">
      <div className="w-1 h-[200px] bg-ciano/20 relative">
        <div
          className="absolute left-0 top-0 w-full bg-gradient-to-t from-magma via-ouro to-ciano transition-[height] duration-700 ease-out"
          style={{ height: `${prog}%` }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-white bg-noite transition-[top] duration-700 ease-out"
          style={{ top: `${prog}%` }}
        />
      </div>
      <span
        className={`text-[12px] font-pixel uppercase tracking-widest opacity-70 transition-opacity duration-300 ${
          ativa ? `opacity-100 text-${ativa.cor}` : ''
        }`}
      >
        {ativa?.label}
      </span>
    </nav>
  )
}
