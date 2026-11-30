const filtros = document.querySelectorAll('[data-filter]');
const trabajos = document.querySelectorAll('.work-card');
const buscador = document.getElementById('buscar');
const resultados = document.getElementById('resultados');
const vacio = document.getElementById('sin-resultados');
let categoria = 'Todos';

function normalizar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function filtrarTrabajos() {
  const palabras = normalizar(buscador.value.trim()).split(/\s+/).filter(Boolean);
  let cantidad = 0;

  trabajos.forEach(function (trabajo) {
    const coincideTema = categoria === 'Todos' || trabajo.dataset.category === categoria;
    const texto = normalizar(trabajo.dataset.search);
    const coincideBusqueda = palabras.every(function (palabra) {
      return texto.includes(palabra);
    });
    trabajo.hidden = !(coincideTema && coincideBusqueda);
    if (!trabajo.hidden) cantidad++;
  });

  resultados.textContent = cantidad + (cantidad === 1 ? ' trabajo' : ' trabajos');
  vacio.hidden = cantidad !== 0;
}

filtros.forEach(function (boton) {
  boton.addEventListener('click', function () {
    categoria = boton.dataset.filter;
    filtros.forEach(function (filtro) {
      const activo = filtro === boton;
      filtro.classList.toggle('active', activo);
      filtro.setAttribute('aria-pressed', String(activo));
    });
    filtrarTrabajos();
  });
});

buscador.addEventListener('input', filtrarTrabajos);
document.getElementById('limpiar').addEventListener('click', function () {
  buscador.value = '';
  filtros[0].click();
  buscador.focus();
});
