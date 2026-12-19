import { contato } from '../data/conteudo'
import Onda from './Onda'

const linhas = [
  ['WhatsApp', contato.whatsapp],
  ['E-mail', contato.email],
  ['LinkedIn', contato.linkedin],
] as const

export default function Contato() {
  return (
    <>
    <Onda cor="#ffe27a" />
    <footer id="contato" className="bg-gradient-to-b from-[#ffe27a] via-[#ff9ec7] to-[#9ff3f5] px-6 pb-20 pt-10 text-noite">
      <div className="mx-auto flex max-w-[1072px] flex-col gap-5">
        <h2 className="revela texto-degrade-escuro w-fit text-[clamp(36px,6vw,72px)] leading-[1.05]">Bora tirar sua ideia do papel?</h2>
        {linhas.map(([nome, valor]) => (
          <p key={nome} className="text-xl">
            {nome}: {valor}
          </p>
        ))}
        <p className="pt-8 text-[#55555f]">AmTech · Anderson Menegatti · Chapecó (SC)</p>
      </div>
    </footer>
    </>
  )
}
