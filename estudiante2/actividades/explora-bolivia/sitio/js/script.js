(() => {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menuPrincipal');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
  }));
  // Navegación manual: el visitante controla el movimiento.
  const slider = document.getElementById('paisajes');
  const carousel = new bootstrap.Carousel(slider, { interval: 5000, ride: false, touch: true });
  document.getElementById('anterior').addEventListener('click', () => carousel.prev());
  document.getElementById('siguiente').addEventListener('click', () => carousel.next());
  const dots = [...document.querySelectorAll('[data-slide]')];
  dots.forEach(dot => dot.addEventListener('click', () => carousel.to(Number(dot.dataset.slide))));
  slider.addEventListener('slid.bs.carousel', event => {
    dots.forEach((dot, index) => {
      dot.classList.toggle('selected', index === event.to);
      if (index === event.to) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  });
  const form = document.getElementById('formularioContacto');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = document.getElementById('resultadoFormulario');
    if (!form.nombre.value.trim() || form.mensaje.value.trim().length < 10) {
      result.textContent = 'Escribe tu nombre y un mensaje de al menos 10 caracteres, sin contar espacios externos.';
      result.hidden = false;
      return;
    }
    result.textContent = '¡Gracias, ' + form.nombre.value.trim() + '! Los datos son válidos. Esta demostración no envía mensajes.';
    result.hidden = false;
  });
})();

