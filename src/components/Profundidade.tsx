import { useEffect, useState } from 'react'

type Camada = { id: string; nome: string; de: number; ate: number; cor: string }

// Profundidade em km: positivo é acima da superfície, negativo é abaixo.
const CAMADAS: Camada[] = [
  { id: 'espaco', nome: 'ESPAÇO', de: 400, ate: 100, cor: '#2de2e6' },
  { id: 'superficie', nome: 'SUPERFÍCIE / -50 M', de: 0, ate: -0.2, cor: '#2de2e6' },
  { id: 'crepusculo', nome: 'CREPÚSCULO / -500 M', de: -0.2, ate: -1, cor: '#6a2478' },
  { id: 'abissal', nome: 'FOSSA ABISSAL / -11.000 M', de: -1, ate: -11, cor: '#0a0620' },
  { id: 'manto', nome: 'MANTO / -1.500 KM', de: -11, ate: -2900, cor: '#ff7a1a' },
  { id: 'nucleo', nome: 'NÚCLEO / -6.371 KM', de: -5100, ate: -6371, cor: '#fffbe0' },
]

function formatar(km: number) {
  const a = Math.abs(km)
  const sinal = km > 0.0005 ? '+' : km < -0.0005 ? '−' : ''
  if (a <= 11) return `${sinal}${Math.round(a * 1000).toLocaleString('pt-BR')} M`
  return `${sinal}${Math.round(a).toLocaleString('pt-BR')} KM`
}

/** Medidor fixo que mostra em qual camada da Terra você está e a profundidade. */
export default function Profundidade() {
  const [info, setInfo] = useState({ nome: CAMADAS[0].nome, valor: formatar(400), cor: CAMADAS[0].cor })

  useEffect(() => {
    let quadro = 0
    const calcular = () => {
      const meio = window.scrollY + window.innerHeight * 0.5
      let achada = CAMADAS[0]
      let km = CAMADAS[0].de
      for (const c of CAMADAS) {
        const el = document.querySelector<HTMLElement>(`[data-camada="${c.id}"]`)
        if (!el) continue
        const topo = el.getBoundingClientRect().top + window.scrollY
        const fim = topo + el.offsetHeight
        if (meio >= topo) {
          achada = c
          const f = Math.min(1, Math.max(0, (meio - topo) / (fim - topo)))
          km = c.de + (c.ate - c.de) * f
        }
      }
      const valor = formatar(km)
      setInfo((a) => (a.valor === valor && a.nome === achada.nome ? a : { nome: achada.nome, valor, cor: achada.cor }))
    }
    const agendar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(calcular)
    }
    calcular()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-4 right-4 z-50 border border-white/25 bg-black/65 px-4 py-2 font-pixel leading-tight backdrop-blur-sm"
    >
      <div className="text-base text-white/60">CAMADA</div>
      <div className="text-xl" style={{ color: info.cor }}>
        {info.nome}
      </div>
      <div className="text-2xl text-white">{info.valor}</div>
    </div>
  )
}
