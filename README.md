# AmTech

Landing page da AmTech feita com Vite, React, TypeScript e Tailwind CSS.
Estética retro arcade / pixel art / synthwave: bordas retas, alto contraste, sombras sólidas e fonte pixel/monospace.

## Jornada — descida contínua da superfície do oceano até o núcleo da Terra

As seções são empilhadas verticalmente e simulam uma descida:

| Camada | Profundidade | O que tem |
|--------|--------------|-----------|
| Espaço sideral | acima da Terra | Foguetes, planetas, estrelas, cometas, disco voador |
| Zona da Luz | 0m a -200m | Raios de sol, bolhas, cardume, tartaruga, golfinho |
| Zona do Crepúsculo | -200m a -1.000m | Neve marinha, águas-vivas bioluminescentes, lula, peixe-lanterna |
| Fossa Abissal | -1.000m a -11.000m | Fendas vulcânicas, fontes hidrotermais, peixe-diabo, lula-gigante, tubarão-cobra |
| Manto e Crosta | -11 km a -2.900 km | Rocha escura, veios de lava incandescente |
| Núcleo da Terra | -5.100 km a -6.371 km | Esfera do núcleo, anéis de energia, contato |

## Indicador HUD `CAMADA`

Fixado no canto inferior direito, atualiza dinamicamente conforme o scroll passa por cada profundidade (`CAMADA: NOME / valor`).

## Como rodar

    npm install
    npm run dev       # desenvolvimento
    npm run build     # gera a pasta dist/ para publicar

## Onde mexer

- `src/App.tsx`: ordem e agrupamento das camadas (`data-camada`)
- `src/components/Profundidade.tsx`: definição das camadas e profundidades do HUD
- `src/components/Luz.tsx`: Zona da Luz
- `src/components/Crepusculo.tsx`: Zona do Crepúsculo
- `src/components/Abissal.tsx`: Fossa Abissal
- `src/components/Manto.tsx`: Manto e Crosta
- `src/components/Espaco.tsx`: espaço sideral (mantido)
- `src/components/Hero.tsx`, `Servicos.tsx`, `Projeto.tsx`, `Contato.tsx`: conteúdo de cada seção
- `src/data/conteudo.ts`: textos dos serviços, SmokeShop e contato
- `tailwind.config.js`: cores, fontes e animações da marca

## Publicar na Vercel

Importe o repositório na Vercel. Ela detecta o Vite sozinha (build: `npm run build`, saída: `dist`).
