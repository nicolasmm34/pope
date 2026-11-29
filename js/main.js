const nav = document.querySelector('#nav');
const navToggle = document.querySelector('#navToggle');
const navMenu = document.querySelector('#navMenu');
const navLinks = document.querySelectorAll('.nav__link');

function mostrarMenu(mostrar) {
  navMenu.classList.toggle('is-open', mostrar);
  navToggle.setAttribute('aria-expanded', mostrar);
  navToggle.setAttribute('aria-label', mostrar ? 'Cerrar menú' : 'Abrir menú');
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const abierto = navToggle.getAttribute('aria-expanded') === 'true';
    mostrarMenu(!abierto);
  });

  navLinks.forEach((enlace) => {
    enlace.addEventListener('click', () => mostrarMenu(false));
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
      mostrarMenu(false);
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) mostrarMenu(false);
  });
}

function actualizarNavegacion() {
  if (nav) nav.classList.toggle('is-solid', window.scrollY > 40);
}

window.addEventListener('scroll', actualizarNavegacion, { passive: true });
actualizarNavegacion();

const secciones = Array.from(navLinks)
  .map((enlace) => document.querySelector(enlace.getAttribute('href')))
  .filter((seccion) => seccion);

function activarEnlace(id) {
  navLinks.forEach((enlace) => {
    enlace.classList.toggle('is-active', enlace.getAttribute('href') === `#${id}`);
  });
}

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) activarEnlace(entrada.target.id);
    });
  }, {
    rootMargin: '-30% 0px -55% 0px',
    threshold: 0.2
  });

  secciones.forEach((seccion) => observador.observe(seccion));
}
