/* ==========================================================================
   Curriculum web — Nicolás Montiel Melendi
   Proyecto Curriculum2 · JavaScript vanilla (sin dependencias)
   --------------------------------------------------------------------------
   1. Menú móvil
   2. Barra de navegación sólida al hacer scroll
   3. Scroll-spy (sección activa)
   4. Animaciones de entrada (IntersectionObserver)
   5. Barras de habilidades
   7. Año del pie
   ========================================================================== */
(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ======================================================================
     1. MENÚ MÓVIL
     ====================================================================== */
  const Nav = {
    init() {
      const toggle = $('#navToggle');
      const menu   = $('#navMenu');
      if (!toggle || !menu) return;

      const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        menu.classList.toggle('is-open', open);
      };

      toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });

      $$('.nav__link', menu).forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
          toggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 860) setOpen(false);
      });
    }
  };

  /* ======================================================================
     2. NAVEGACIÓN SÓLIDA AL HACER SCROLL
     ====================================================================== */
  const NavSolid = {
    init() {
      const nav = $('#nav');
      if (!nav) return;
      const update = () => nav.classList.toggle('is-solid', window.scrollY > 40);
      update();
      window.addEventListener('scroll', update, { passive: true });
    }
  };

  /* ======================================================================
     3. SCROLL-SPY
     ====================================================================== */
  const ScrollSpy = {
    init() {
      const links = $$('.nav__link');
      if (!links.length) return;

      const sections = links
        .map((link) => {
          const id = link.getAttribute('href');
          return id && id.startsWith('#') ? document.querySelector(id) : null;
        })
        .filter(Boolean);
      if (!sections.length) return;

      const activate = (id) => {
        links.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length) activate(visible[0].target.id);
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.2, 0.5, 1] }
      );

      sections.forEach((s) => observer.observe(s));
    }
  };

  /* ======================================================================
     4. ANIMACIONES DE ENTRADA
     ====================================================================== */
  const Reveal = {
    init() {
      const items = $$('.reveal');
      if (!items.length) return;

      if (!('IntersectionObserver' in window) || reducedMotion) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
      );

      items.forEach((el) => observer.observe(el));
    }
  };

  /* ======================================================================
     7. AÑO DEL PIE
     ====================================================================== */
  const Year = {
    init() {
      const el = $('#year');
      if (el) el.textContent = new Date().getFullYear();
    }
  };

  /* ======================================================================
     INICIALIZACIÓN
     ====================================================================== */
  const boot = () => {
    Nav.init();
    NavSolid.init();
    ScrollSpy.init();
    Reveal.init();
    Year.init();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
