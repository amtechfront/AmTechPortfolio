/** Número "aleatório" estável (sempre o mesmo para o mesmo i), para não mudar a cada render. */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
