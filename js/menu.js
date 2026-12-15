'use strict';

const botaoMenu = document.querySelector('.menu-toggle');
const navegacao = document.querySelector('.nav-links');

if (botaoMenu && navegacao) {
  function fecharMenu() {
    navegacao.classList.remove('menu-open');
    botaoMenu.textContent = '☰';
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }

  botaoMenu.addEventListener('click', () => {
    const aberto = navegacao.classList.toggle('menu-open');

    botaoMenu.textContent = aberto ? '✕' : '☰';
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
  });

  navegacao.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') fecharMenu();
  });
}
