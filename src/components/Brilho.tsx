import { useEffect, useRef } from 'react'

/** Luz de degradê que acompanha o mouse (só em telas com mouse e sem movimento reduzido). */
export default function Brilho() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return
    let quadro = 0
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 210}px, ${e.clientY - 210}px, 0)`
        el.style.opacity = '1'
      })
    }
    window.addEventListener('pointermove', mover)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('pointermove', mover)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,46,136,.28),rgba(45,226,230,.12)_45%,transparent_70%)] opacity-0 mix-blend-screen transition-opacity duration-500"
    />
  )
}
