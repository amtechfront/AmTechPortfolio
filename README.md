# AmTech

Landing page da AmTech feita com Vite, React, TypeScript e Tailwind CSS.
A página desce do espaço até o fundo do mar, passando por todas as zonas do oceano.

## Como rodar

    npm install
    npm run dev       # abre em http://localhost:5173
    npm run build     # gera a pasta dist/ para publicar
    npm run preview   # testa o build localmente

## Onde mexer

- `src/data/conteudo.ts`: textos dos serviços, dados da SmokeShop e o seu contato (WhatsApp, e-mail e LinkedIn).
- `src/components/`: cada parte da página em um arquivo.
- `src/components/camadas/`: os cenários do oceano e os bichos (`Animais.tsx`).
- `src/lib/ciclo.tsx`: duração do dia e da noite (`CICLO`, em segundos).
- `tailwind.config.js`: cores, fontes e animações da marca.

## Publicar

### Vercel
1. Suba a pasta para um repositório no GitHub.
2. Na Vercel, clique em "Add New > Project" e importe o repositório.
3. Ela detecta o Vite sozinha (build: `npm run build`, saída: `dist`). Clique em Deploy.

### Netlify, Cloudflare Pages ou hospedagem comum
Rode `npm run build` e envie o conteúdo da pasta `dist/`.
Também existe o arquivo `amtech-site-dist.zip`, que já é essa pasta pronta.
