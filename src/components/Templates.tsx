import { templates } from '../data/conteudo'

export default function Templates() {
  return (
    <section
      id="templates"
      data-camada="superficie"
      className="relative overflow-hidden"
    >
      <div className="relative z-10 mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-[340px] pt-40">
        <h2 className="revela text-[clamp(36px,6vw,72px)] leading-[1.05] [text-shadow:4px_4px_0_#05030b]">
          Templates para o seu negócio
        </h2>
        <p className="revela max-w-[600px] text-xl leading-relaxed text-[#d9ccf5]">
          Escolha o modelo que cabe no seu bolso. Do cardápio simples à loja com painel e banco de dados.
        </p>
        <div className="revela mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <a
              key={t.nome}
              href={`/templates/${t.nome}.html`}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex flex-col gap-4 p-7 border-2 bg-[#03203f] hover:border-[#ff2e88] transition-colors group"
            >
              <div className="flex items-start gap-3">
                <span className="text-xl" aria-hidden="true">
                  {t.tipo === 'vitrine' ? '🏪' : t.tipo === 'completa' ? '🛒' : t.tipo === 'catalogo' ? '📋' : t.tipo === 'agendamento' ? '📅' : t.tipo === 'landing' ? '📄' : '🪪'}
                </span>
                <span
                  className={`text-xs font-pixel font-bold uppercase tracking-wider px-2 py-1 rounded bg-[#17110b] text-[#ff2e88] border border-[#ff2e88]/50`}
                >
                  {t.tipo}
                </span>
              </div>
              <h3 className="font-pixel text-xl leading-none group-hover:text-[#ff2e88] transition-colors">
                {t.titulo}
              </h3>
              <span className="text-xs text-[#d9ccf5]/70">{t.subtitulo}</span>
              <p className="text-sm leading-relaxed text-[#a8b2c1] mt-2">{t.descricao}</p>
              <div className="mt-4 flex items-center gap-1 text-[11px] text-[#ff2e88]/80 font-bold">
                {t.recursos.split(' · ').map((r, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-[#ff2e88]/50" />
                    {r}
                  </span>
                ))}
              </div>
              <span className="mt-auto text-[#ff2e88] font-pixel text-sm hover:underline">
                Ver repositório ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
