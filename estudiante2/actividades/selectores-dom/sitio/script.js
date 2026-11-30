// ==========================================
// DEMOSTRACIÓN DE SELECTORES DE DOM EN JS
// ==========================================

// 1. getElementById
// Selecciona un único elemento por su atributo ID único.
function cambiarTitulo() {
    const titulo = document.getElementById('titulo-principal');
    titulo.innerText = "¡Bienvenido a 67 Travel!";
    titulo.style.color = "#ffe0b2";
}
// Ejecutamos al cargar
cambiarTitulo();


// 2. getElementsByClassName
// Obtiene una HTMLCollection (similar a un array) con todas las coincidencias de la clase.
function resaltarOfertas() {
    const destinosDestacados = document.getElementsByClassName('destacado');
    
    for (let i = 0; i < destinosDestacados.length; i++) {
        destinosDestacados[i].style.fontWeight = 'bold';
        destinosDestacados[i].style.border = '2px solid #ff9800';
    }
}


// 3. getElementsByName
// Obtiene una NodeList de elementos que comparten el atributo HTML 'name' (muy usado en inputs/formularios).
function mostrarPreferencias() {
    const opcionesInteres = document.getElementsByName('interes');
    let seleccionados = [];

    opcionesInteres.forEach(input => {
        if (input.checked) {
            seleccionados.push(input.value);
        }
    });

    if (seleccionados.length > 0) {
        alert("Tus preferencias seleccionadas son: " + seleccionados.join(", "));
    } else {
        alert("Por favor selecciona al menos una preferencia.");
    }
}


// 4. getElementsByTagName
// Obtiene todos los elementos que corresponden a una etiqueta HTML específica (p. ej. <p>, <h2>, <div>).
function analizarEtiquetas() {
    const parrafos = document.getElementsByTagName('p');
    const secciones = document.getElementsByTagName('section');
    
    alert(`En esta página hay ${secciones.length} secciones principales y ${parrafos.length} párrafos.`);
}


// 5. querySelector
// Selecciona el PRIMER elemento que coincida con el selector CSS especificado.
const primerDestino = document.querySelector('.destino');
if (primerDestino) {
    primerDestino.style.boxShadow = "0px 4px 8px rgba(0,0,0,0.2)";
}


// 6. querySelectorAll
// Selecciona TODOS los elementos que coincidan con el selector CSS especificado (devuelve una NodeList).
const titulosSeccion = document.querySelectorAll('section h2');
titulosSeccion.forEach(titulo => {
    titulo.style.color = "#0077b6";
});