// ====== Tema escuro/claro com persistência ======
(function themeManager() {
  const doc = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const STORAGE_KEY = 'portfolio.theme';
  const preferDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(mode) {
    if (mode === 'light') doc.setAttribute('data-theme', 'light');
    else doc.removeAttribute('data-theme'); // dark por padrão
    localStorage.setItem(STORAGE_KEY, mode);
    toggle.innerHTML = mode === 'light' ? '☀️' : '🌙';
    toggle.setAttribute('aria-label', mode === 'light' ? 'Alternar para modo escuro' : 'Alternar para modo claro');
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  setTheme(saved || (preferDark ? 'dark' : 'light'));

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(current === 'light' ? 'dark' : 'light');
  });
})();

// ====== Rolagem suave via JS (para cumprir o requisito explicitamente) ======
(function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const targetId = a.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Fechar menu mobile após navegar
        const menu = document.getElementById('menu');
        if (menu && menu.classList.contains('open')) {
          menu.classList.remove('open');
          document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });
})();

// ====== Menu mobile ======
(function mobileMenu() {
  const btn = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu');
  btn?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
})();

// ====== Ano dinâmico no rodapé ======
document.getElementById('year').textContent = new Date().getFullYear().toString();

// ====== Formulário demonstrativo ======
document.querySelector('.form')?.addEventListener('submit', () => {
  alert('Obrigado! Esta é uma simulação de envio.');
});

// === Carousel da seção "Sobre" ===
(function aboutCarousel(){
  const root = document.querySelector('.about-carousel');
  if (!root) return;

  const track = root.querySelector('.car-track');
  const slides = Array.from(track.children);
  const btnPrev = root.querySelector('.prev');
  const btnNext = root.querySelector('.next');
  let index = 0;

  function update(){
    track.style.transform = `translateX(${-index * 100}%)`;
    slides.forEach((s,i)=>s.classList.toggle('is-active', i===index));
  }

  btnNext?.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    update();
  });

  btnPrev?.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    update();
  });

  // Gestos (arrastar) para mobile/desktop
  let startX = null, deltaX = 0, pid = null;
  track.addEventListener('pointerdown', e => {
    startX = e.clientX;
    deltaX = 0;
    pid = e.pointerId;
    track.setPointerCapture(pid);
  });
  track.addEventListener('pointermove', e => {
    if (startX === null) return;
    deltaX = e.clientX - startX;
  });
  track.addEventListener('pointerup', () => {
    if (startX !== null && Math.abs(deltaX) > 40) {
      index = deltaX < 0 ? (index + 1) % slides.length : (index - 1 + slides.length) % slides.length;
      update();
    }
    startX = null; deltaX = 0;
    if (pid) { try { track.releasePointerCapture(pid); } catch(_){} pid = null; }
  });

  update();
})();
