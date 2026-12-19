import Olho from './Olho'

const links = [
  { href: '#servicos', texto: 'Serviços' },
  { href: '#projetos', texto: 'Projeto' },
  { href: '#contato', texto: 'Contato' },
]

export default function Header() {
  return (
    <header className="relative z-10 mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6 py-7">
      <strong className="flex items-center gap-3.5 font-logo text-[28px] font-normal">
        <Olho id="olho-logo" largura={64} comAtomo />
        AMTECH
      </strong>
      <nav className="flex gap-7">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-ouro transition-transform hover:-translate-y-1 hover:scale-105 hover:text-white"
          >
            {l.texto}
          </a>
        ))}
      </nav>
    </header>
  )
}
