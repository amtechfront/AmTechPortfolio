export const servicos = [
  {
    titulo: 'Sites',
    texto: 'Página para apresentar seu negócio e receber contato.',
    classes: 'border-ciano text-ciano shadow-[8px_8px_0_#2de2e6]',
  },
  {
    titulo: 'Lojas virtuais',
    texto: 'Catálogo, pedido e pagamento pela internet.',
    classes: 'border-rosa text-rosa shadow-[8px_8px_0_#ff2e88]',
  },
  {
    titulo: 'Painel admin',
    texto: 'Acompanhe os pedidos em um só lugar.',
    classes: 'border-ouro text-ouro shadow-[8px_8px_0_#ffd23f]',
  },
] as const

export const faixa = ['SITES', 'LOJAS VIRTUAIS', 'PAINEL ADMIN', 'PAGAMENTO ONLINE'] as const

export const palavras = ['VENDENDO', 'CRESCENDO', 'BRILHANDO'] as const

export const smokeshop = {
  nome: 'SmokeShop',
  texto:
    'Loja de sedas, filtros e acessórios com visual old school e psicodélico. Projeto de demonstração.',
  recursos: 'Mercado Pago · Área do cliente · Painel admin · Confirmação de idade',
  url: 'https://amtech-smoke-shop.vercel.app',
}



export const templates = [
  {
    nome: 'amtech-tpl-loja-simples',
    titulo: 'Loja Simples',
    subtitulo: 'Vitrine / Cardápio Digital',
    descricao:
      'Loja virtual com painel admin, carrinho no localStorage e fechamento direto pelo WhatsApp. Sem Mercado Pago.',
    recursos: 'Painel admin · Carrinho localStorage · Pedido via WhatsApp · Sem banco de pagamento',
    url: 'https://github.com/amtechfront/amtech-tpl-loja-simples',
    demo: 'https://amtech-tpl-loja-simples.vercel.app',
    tipo: 'vitrine',
  },
  {
    nome: 'amtech-tpl-loja-completa',
    titulo: 'Loja Completa',
    subtitulo: 'E-commerce com Banco e Admin',
    descricao:
      'Loja completa com Turso (SQLite), painel administrativo, cálculo de frete por CEP, checkout híbrido WhatsApp + Mercado Pago (Pix/cartão) e autenticação de cliente.',
    recursos: 'Banco Turso · Painel admin · Frete por CEP · Mercado Pago · Login cliente',
    url: 'https://github.com/amtechfront/amtech-tpl-loja-completa',
    demo: 'https://amtech-smoke-shop.vercel.app',
    tipo: 'completa',
  },
  {
    nome: 'amtech-tpl-catalogo-pro',
    titulo: 'Catálogo de Carros',
    subtitulo: 'Vitrine de Veículos com Fotos e WhatsApp',
    descricao:
      'Catálogo de veículos com foto de cada carro, especificações, preço e botão para chamar o dono direto pelo WhatsApp. Painel admin para inserir e marcar como vendido.',
    recursos: 'Fotos dos veículos · Especificações · Contato WhatsApp · Painel admin',
    url: 'https://github.com/amtechfront/amtech-tpl-catalogo-pro',
    demo: 'https://amtech-tpl-catalogo-pro.vercel.app',
    tipo: 'catalogo',
  },
] as const;

// Troque pelos seus dados reais
export const contato = {
  whatsapp: '[SEU NÚMERO]',
  email: '[SEU E-MAIL]',
  linkedin: '[SEU LINK]',
}
