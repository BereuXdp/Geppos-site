// AnimateOnScroll em JavaScript puro, no espírito da diretiva v-animateonscroll do PrimeVue
// (o site não usa Vue). Ver assets/aos.css para os nomes das animações.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('aos') || !('IntersectionObserver' in window)) {
    root.classList.remove('aos');
    return;
  }

  document.querySelectorAll('[data-aos-stagger]').forEach((parent) => {
    const step = Number(parent.dataset.aosStagger) || 90;
    [...parent.querySelectorAll(':scope > [data-aos]')].forEach((el, i) => {
      el.style.setProperty('--aos-delay', `${(i * step) / 1000}s`);
    });
  });
  document.querySelectorAll('[data-aos-delay]').forEach((el) => {
    el.style.setProperty('--aos-delay', `${Number(el.dataset.aosDelay) / 1000}s`);
  });

  // Entrada e saída usam observadores diferentes. O observador mede o elemento já
  // transformado pela animação (zoomin começa em scale(.86), fadeinup 40px abaixo):
  // com um só observador, um elemento parado na borda entrava, encolhia, saía,
  // voltava ao tamanho e entrava de novo, piscando sem parar. Agora ele só sai
  // quando estiver totalmente fora da tela.
  const enter = new IntersectionObserver((entries) => entries.forEach(({ target: el, isIntersecting }) => {
    if (!isIntersecting || el.classList.contains('aos-in')) return;
    el.classList.remove('aos-out');
    el.classList.add('aos-in');
    if ('aosOnce' in el.dataset) { enter.unobserve(el); exit.unobserve(el); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  const exit = new IntersectionObserver((entries) => entries.forEach(({ target: el, isIntersecting }) => {
    if (isIntersecting || !el.classList.contains('aos-in')) return;
    el.classList.remove('aos-in');
    el.classList.add('aos-out');
  }), { threshold: 0 });

  document.querySelectorAll('[data-aos]').forEach((el) => { enter.observe(el); exit.observe(el); });
})();
