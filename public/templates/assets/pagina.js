// Liga os botões de demo e de WhatsApp de cada página.
(function () {
  var cfg = window.AMTECH || {};
  var modelo = document.body.dataset.modelo;
  var nome = document.body.dataset.nome || 'de site';

  // Botão de demo ao vivo
  var demo = (cfg.demos || {})[modelo];
  document.querySelectorAll('.js-demo').forEach(function (a) {
    if (demo) {
      a.href = demo;
    } else {
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      a.removeAttribute('target');
      a.textContent = 'Demo em breve';
    }
  });

  // Botões de WhatsApp
  var numero = String(cfg.whatsapp || '').replace(/\D/g, '');
  var pronto = numero.length >= 10;
  var texto = (cfg.mensagem || '').replace('{nome}', nome);
  document.querySelectorAll('.js-whats').forEach(function (a) {
    if (pronto) {
      a.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(texto);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    } else {
      a.href = '#contato';
    }
  });
})();
