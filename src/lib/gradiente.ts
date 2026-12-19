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
