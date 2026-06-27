/* ============================================================
   CELLAIRIS SERVICE — Interações
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── HEADER SCROLL ─────────────────────────────────── */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── MOBILE NAV ────────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const nav       = document.getElementById('nav');

  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  document.addEventListener('click', e => {
    if (nav.classList.contains('is-open') &&
        !nav.contains(e.target) &&
        !navToggle.contains(e.target)) {
      nav.classList.remove('is-open');
    }
  });

  /* ── SMOOTH SCROLL COM OFFSET ──────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#top' || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── SCROLL REVEAL ─────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ── DEVICE SCAN ANIMATION ─────────────────────────── */
  // Assinatura visual: linha de scan que desce pelo card,
  // e ao chegar embaixo transforma "quebrado" em "consertado".
  const scanLine   = document.getElementById('scanLine');
  const brokenEl   = document.getElementById('brokenState');
  const fixedEl    = document.getElementById('fixedState');

  if (scanLine && brokenEl && fixedEl) {
    const CARD_H  = 260;  // altura aproximada do card em px
    const DURATION = 1600; // duração do scan em ms
    const PAUSE    = 2000; // pausa entre ciclos
    const RESET_PAUSE = 1200; // tempo em fixed antes de resetar

    let state = 'broken'; // 'broken' | 'scanning' | 'fixed'

    const runScan = () => {
      if (state !== 'broken') return;
      state = 'scanning';

      // reset visual: tela quebrada visível, linha no topo
      brokenEl.style.opacity = '1';
      fixedEl.style.opacity  = '0';
      scanLine.style.transition = 'none';
      scanLine.style.transform  = 'translateY(0px)';

      // pequeno tick para forçar reflow antes de animar
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scanLine.style.transition = `transform ${DURATION}ms linear`;
          scanLine.style.transform  = `translateY(${CARD_H}px)`;

          // ao chegar embaixo: mostrar "consertado"
          setTimeout(() => {
            brokenEl.style.opacity = '0';
            fixedEl.style.opacity  = '1';
            state = 'fixed';

            // depois de um tempo, resetar para reiniciar ciclo
            setTimeout(() => {
              state = 'broken';
              setTimeout(runScan, PAUSE);
            }, RESET_PAUSE);
          }, DURATION - 100);
        });
      });
    };

    // inicia após 1.5s (tempo de a página carregar e hero entrar)
    setTimeout(runScan, 1500);
  }

  /* ── ACTIVE NAV ON SCROLL ──────────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
    });
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${current}`;
      link.style.color = active ? 'var(--text)' : '';
    });
  }, { passive: true });

});
