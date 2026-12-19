const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16))

const misturar = (a: string, b: string, t: number) => {
  const x = hex(a)
  const y = hex(b)
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')
}

/** Gera paradas de degradê com transição suave (smoothstep) entre as cores. */
export function paradas(cores: string[], n = 13) {
  const seg = cores.length - 1
  return Array.from({ length: n }, (_, k) => {
    const p = k / (n - 1)
    const f = p * seg
    const i = Math.min(Math.floor(f), seg - 1)
    const t = f - i
    return { offset: p, cor: misturar(cores[i], cores[i + 1], t * t * (3 - 2 * t)) }
  })
}

/** Degradê linear em CSS, com transição suave entre todas as cores. */
export function degradeCss(cores: string[], angulo = '180deg', n = 24) {
  const lista = paradas(cores, n).map((p) => `${p.cor} ${(p.offset * 100).toFixed(1)}%`)
  return `linear-gradient(${angulo}, ${lista.join(', ')})`
}

/** Cor numa posição (0 a 1) de uma lista de cores, com transição suave. */
export function amostra(cores: string[], t: number) {
  const seg = cores.length - 1
  const f = Math.min(Math.max(t, 0), 1) * seg
  const i = Math.min(Math.floor(f), seg - 1)
  const u = f - i
  return misturar(cores[i], cores[i + 1], u * u * (3 - 2 * u))
}

/** Pedaço de um degradê maior: vai da posição `de` até `ate` (0 a 1) da lista de cores. */
export function degradeFatia(cores: string[], de: number, ate: number, n = 22) {
  const lista = Array.from({ length: n }, (_, k) => {
    const p = k / (n - 1)
    return `${amostra(cores, de + (ate - de) * p)} ${(p * 100).toFixed(1)}%`
  })
  return `linear-gradient(180deg, ${lista.join(', ')})`
}

/** Cores do mar, da superfície clara até a escuridão total do fundo. */
export const CORES_MAR = ['#5fdcf0', '#35b8e8', '#1f90d8', '#1669c0', '#1048a2', '#0b3283', '#082263', '#05143f', '#030b27', '#01040f']
