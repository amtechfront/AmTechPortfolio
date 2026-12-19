import { useEffect, useState } from 'react'

/** Pontos [fração da seção, profundidade em km]. Positivo é acima do mar, negativo é abaixo. */
type Secao = { id: string; pontos: [number, number][] }

const SECOES: Secao[] = [
  { id: 'espaco', pontos: [[0, 400], [1, 100]] },
  { id: 'superficie', pontos: [[0, 12], [1, 0]] },
  { id: 'mar', pontos: [[0, 0], [1, -1]] },
  { id: 'abismo', pontos: [[0, -1], [1, -6]] },
  { id: 'fossa', pontos: [[0, -6.5], [1, -11]] },
]

function zona(km: number, secao: string): [string, string] {
  if (km >= 100) return ['ESPAÇO', '#2de2e6']
  if (secao === 'superficie') return ['SUPERFÍCIE DO MAR', '#ff8fc0']
  if (km > -0.2) return ['ZONA DA LUZ', '#7fe6ff']
  if (km > -1) return ['ZONA DO CREPÚSCULO', '#5aa8ff']
  if (km > -4) return ['ZONA DA MEIA-NOITE', '#8a9bff']
  if (km > -6) return ['ZONA ABISSAL', '#9b87ff']
  return ['FOSSA OCEÂNICA', '#b48bff']
}

function interpolar(pontos: [number, number][], f: number) {
  for (let i = 1; i < pontos.length; i++) {
    if (f <= pontos[i][0]) {
      const [f0, k0] = pontos[i - 1]
      const [f1, k1] = pontos[i]
      return k0 + ((k1 - k0) * (f - f0)) / (f1 - f0)
    }
  }
  return pontos[pontos.length - 1][1]
}

function formatar(km: number) {
  const a = Math.abs(km)
  const sinal = km > 0.0005 ? '+' : km < -0.0005 ? '−' : ''
  if (a < 1) return `${sinal}${Math.round(a * 1000)} M`
  return `${sinal}${Math.round(a).toLocaleString('pt-BR')} KM`
}

/** Medidor fixo que mostra em qual zona você está e a profundidade. */
export default function Profundidade() {
  const [info, setInfo] = useState({ nome: 'ESPAÇO', valor: formatar(400), cor: '#2de2e6' })

  useEffect(() => {
    let quadro = 0
    const calcular = () => {
      const meio = window.scrollY + window.innerHeight * 0.5
      let atual = SECOES[0]
      let f = 0
      for (const c of SECOES) {
        const el = document.querySelector<HTMLElement>(`[data-camada="${c.id}"]`)
        if (!el) continue
        const topo = el.getBoundingClientRect().top + window.scrollY
        if (meio >= topo) {
          atual = c
          f = Math.min(1, Math.max(0, (meio - topo) / el.offsetHeight))
        }
      }
      const km = interpolar(atual.pontos, f)
      const [nome, cor] = zona(km, atual.id)
      const valor = formatar(km)
      setInfo((a) => (a.valor === valor && a.nome === nome ? a : { nome, valor, cor }))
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
      <div className="text-base text-white/60">VOCÊ ESTÁ EM</div>
      <div className="text-xl" style={{ color: info.cor }}>
        {info.nome}
      </div>
      <div className="text-2xl text-white">{info.valor}</div>
    </div>
  )
}
