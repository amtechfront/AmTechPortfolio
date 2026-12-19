import { contato } from '../data/conteudo'
import { CORES_MAR, degradeFatia } from '../lib/gradiente'
import FundoFossa from './camadas/FundoFossa'

const FUNDO = degradeFatia(CORES_MAR, 0.78, 1)

const linhas = [
  ['WhatsApp', contato.whatsapp, 'tel'],
  ['E-mail', contato.email, 'email'],
  ['LinkedIn', contato.linkedin, 'external'],
] as const

export default function Contato() {
  return (
    <footer id="contato" data-camada="fossa" className="relative overflow-hidden text-white" style={{ backgroundImage: FUNDO }}>
      <FundoFossa />
      <div className="relative z-10 mx-auto flex max-w-[1072px] flex-col gap-5 px-6 pb-[340px] pt-40">
        <h2 className="revela text-[clamp(36px,6vw,72px)] leading-[1.05] [text-shadow:4px_4px_0_#05030b]">
          Bora tirar sua ideia do papel?
        </h2>
        {linhas.map(([nome, valor, tipo]) => {
          const externo = tipo === 'external'
          const href = tipo === 'tel' ? `tel:${valor}` : tipo === 'email' ? `mailto:${valor}` : valor
          return (
            <p key={nome} className="max-w-[560px] border-b border-white/25 pb-3 text-xl">
              {nome}:{' '}
              {externo ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-ciano no-underline hover:underline">
                  {valor}
                </a>
              ) : (
                <a href={href} className="text-ciano no-underline hover:underline">
                  {valor}
                </a>
              )}
            </p>
          )
        })}
        <p className="pt-6 text-white/70">AmTech · Anderson Menegatti · Chapecó (SC)</p>
      </div>
    </footer>
  )
}
