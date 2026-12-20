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
      'Loja virtual estática sem banco de dados. Carrinho no localStorage e fechamento direto pelo WhatsApp. Ideal para pequenos negócios que querem começar rápido.',
    recursos: 'Carrinho localStorage · Pedido via WhatsApp · Sem banco · SSG estático',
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
    demo: 'https://amtech-tpl-loja-completa.vercel.app',
    tipo: 'completa',
  },
  {
    nome: 'amtech-tpl-catalogo-pro',
    titulo: 'Catálogo Pro',
    subtitulo: 'Vitrine de Veículos / Imóveis',
    descricao:
      'Vitrine de anúncios de veículos ou imóveis com Turso, painel admin, filtros de categoria e contato direto por WhatsApp por item. Sem carrinho, sem checkout.',
    recursos: 'Banco Turso · Filtros · Contato WhatsApp por item · Painel admin',
    url: 'https://github.com/amtechfront/amtech-tpl-catalogo-pro',
    demo: 'https://amtech-tpl-catalogo-pro.vercel.app',
    tipo: 'catalogo',
  },
  {
    nome: 'amtech-tpl-agendamento',
    titulo: 'Agendamento Online',
    subtitulo: 'Sistema de Agendamento com Confirmação',
    descricao:
      'Sistema de agendamento de horários online com Turso, painel administrativo e confirmação de agendamento pelo WhatsApp.',
    recursos: 'Banco Turso · Agendamento de horários · Confirmação WhatsApp · Painel admin',
    url: 'https://github.com/amtechfront/amtech-tpl-agendamento',
    demo: 'https://amtech-tpl-agendamento.vercel.app',
    tipo: 'agendamento',
  },
  {
    nome: 'amtech-tpl-landing',
    titulo: 'Landing Page',
    subtitulo: 'Alta Conversão com WhatsApp',
    descricao:
      'Landing page estática (SSG) focada em conversão direta para WhatsApp. Sem banco, sem admin, sem carrinho. Ideal para serviços e profissionais autônomos.',
    recursos: 'SSG estático · CTA WhatsApp · Hero · Serviços · FAQ · Contato',
    url: 'https://github.com/amtechfront/amtech-tpl-landing',
    demo: 'https://amtech-tpl-landing.vercel.app',
    tipo: 'landing',
  },
  {
    nome: 'amtech-tpl-biolink',
    titulo: 'Bio Link',
    subtitulo: 'Cartão Digital Ultra-Rápido',
    descricao:
      'Cartão digital / bio link estático ultra-rápido com avatar, bio, links rápidos e contato direto pelo WhatsApp. Sem banco, sem admin.',
    recursos: 'Avatar e bio · Links rápidos · WhatsApp direto · Página única estática',
    url: 'https://github.com/amtechfront/amtech-tpl-biolink',
    demo: 'https://amtech-tpl-biolink.vercel.app',
    tipo: 'biolink',
  },
] as const;

// Troque pelos seus dados reais
export const contato = {
  whatsapp: '[SEU NÚMERO]',
  email: '[SEU E-MAIL]',
  linkedin: '[SEU LINK]',
}
