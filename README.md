# AmTech

Landing page da AmTech feita com Vite, React, TypeScript e Tailwind CSS.

## Como rodar

    npm install
    npm run dev       # desenvolvimento
    npm run build     # gera a pasta dist/ para publicar

## Onde mexer

- `src/data/conteudo.ts`: textos dos serviços, dados da SmokeShop e seu contato (WhatsApp, e-mail e LinkedIn).
- `src/components/`: cada parte da página em um arquivo.
- `src/lib/ciclo.tsx`: duração do dia e da noite (`CICLO`, em segundos).
- `tailwind.config.js`: cores, fontes e animações da marca.

## Publicar na Vercel

Importe o repositório na Vercel. Ela detecta o Vite sozinha (build: `npm run build`, saída: `dist`).

## Estrutura visual (5 camadas)

| Camada | Seção | Conteúdo |
|--------|-------|----------|
| 1 — Espaço | `Hero` | Logo, navegação, título, proposta, CTA, estrelas e planetas |
| 2 — Oceano | `Oceano` + `CriaturasMarinhas` | Tons azul/ciano, raios de luz, bolhas e bichos marinhos nadando |
| 3 — Superfície | `Servicos` | Cards interativos: Sites, Lojas virtuais, Painel admin |
| 4 — Caverna de Cristais | `Projeto` | SmokeShop com preview, tecnologias e botão "Abrir a loja" |
| 5 — Núcleo | `Contato` | CTA final e contatos (WhatsApp, E-mail, LinkedIn) |

## Onde mexer

- `src/data/conteudo.ts`: textos dos serviços, dados da SmokeShop e contato.
- `src/components/`: cada parte da página (Hero, Oceano, Servicos, Projeto, Contato, Header, etc.).
- `src/index.css`: tokens, componentes (`.card-servico`, `.cta`) e keyframes.
- `tailwind.config.js`: cores, fontes e animações da marca.
- `src/App.tsx`: composição das seções e ordem da jornada.

## Identidade visual

- Cores: noite `#160b2e`, ciano `#2de2e6`, rosa `#ff2e88`, ouro `#ffd23f`, oceano `#0b1833`, magma `#e5383b`.
- Fontes: Monoton (títulos especiais), Space Grotesk (interface), VT323 (retrô/UI).
- Animações apenas em `transform`/`opacity`; respeita `prefers-reduced-motion`.
