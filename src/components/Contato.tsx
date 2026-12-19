import { contato } from '../data/conteudo'
import { degradeCss } from '../lib/gradiente'
import FundoMagma from './camadas/FundoMagma'

const FUNDO = degradeCss(['#0a1120', '#1d0c14', '#3a0f0a', '#6e1606', '#a52a0a', '#d9520a', '#ff8a1f', '#ffc04d'])

const linhas = [
  ['WhatsApp', contato.whatsapp],
  ['E-mail', contato.email],
  ['LinkedIn', contato.linkedin],
] as const

export default function Contato() {
  return (
    <footer
      id="contato"
      data-camada="magma"
      className="relative overflow-hidden text-white"
      style={{ backgroundImage: FUNDO }}
    >
      <FundoMagma />
      <div className="relative z-10 mx-auto flex max-w-[1072px] flex-col gap-5 px-6 pb-[420px] pt-40">
        <h2 className="revela text-[clamp(36px,6vw,72px)] leading-[1.05] [text-shadow:4px_4px_0_#3a0a05]">
          Bora tirar sua ideia do papel?
        </h2>
        {linhas.map(([nome, valor]) => (
          <p key={nome} className="max-w-[560px] border-b border-white/25 pb-3 text-xl">
            {nome}: {valor}
          </p>
        ))}
        <p className="pt-6 text-white/70">AmTech · Anderson Menegatti · Chapecó (SC)</p>
      </div>
    </footer>
  )
}
