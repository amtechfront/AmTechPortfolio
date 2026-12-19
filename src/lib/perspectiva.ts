/**
 * Projeção em perspectiva usada na pista.
 * Mundo: xw = posição lateral (a pista vai de -1 a 1) e d = distância até a câmera.
 * Tela: o ponto de fuga fica no horizonte, no centro.
 */
export const CENTRO = 600
export const HORIZONTE = 300
export const K = 264 // largura da pista, em pixels, a 1 de distância
export const H = 96 // altura do chão na tela, em pixels, a 1 de distância
export const VOLTA = 12 // segundos do balanço completo da pista

export type Ponto = [number, number]

export const proj = (xw: number, d: number): Ponto => [CENTRO + (K * xw) / d, HORIZONTE + H / d]
export const altura = (h: number, d: number) => (K * h) / d
export const pts = (ps: Ponto[]) => ps.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

/** Opacidade por distância: some ao longe (neblina) e some quando chega perto demais. */
export function opac(d: number, perto0: number, perto1: number, longe0 = 14, longe1 = 24) {
  if (d >= longe1) return 0
  if (d > longe0) return (longe1 - d) / (longe1 - longe0)
  if (d <= perto1) return 0
  if (d < perto0) return (d - perto1) / (perto0 - perto1)
  return 1
}

/** Amostras de um objeto que anda `passo` de distância na direção da câmera. */
export function quadros<T>(d0: number, passo: number, n: number, f: (d: number) => T) {
  return Array.from({ length: n + 1 }, (_, i) => f(d0 - (passo * i) / n))
}

/** Quanto a pista balança para o lado (em pixels no horizonte) em cada instante. */
export const curva = (t: number) => 28 * Math.sin((2 * Math.PI * t) / VOLTA)
