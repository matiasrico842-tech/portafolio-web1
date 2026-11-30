document.addEventListener("DOMContentLoaded", function() {
    console.log("Sitio web de Elon Musk funcionando correctamente.");

    // Mostrar el año actual
    let anio = document.getElementById("anio");
    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

    // 1. Cambiar el contenido
    let texto = document.getElementById("textoDOM");
    let botonTexto = document.getElementById("btnTexto");

    if (botonTexto && texto) {
        botonTexto.addEventListener("click", function() {
            texto.textContent = "Elon Musk participa en empresas tecnológicas como Tesla y SpaceX.";
        });
    }

    // 2. Modificar estilos CSS
    let botonEstilo = document.getElementById("btnEstilo");

    if (botonEstilo && texto) {
        botonEstilo.addEventListener("click", function() {
            texto.style.backgroundColor = "lightblue";
            texto.style.color = "black";
            texto.style.padding = "15px";
        });
    }

    // 3. Agregar o quitar clases
    let parrafo = document.getElementById("parrafoClase");
    let botonClase = document.getElementById("btnClase");

    if (botonClase && parrafo) {
        botonClase.addEventListener("click", function() {
            parrafo.classList.toggle("resaltado");
        });
    }

    // 4. Consultar y modificar atributos
    let imagen = document.getElementById("imagenDOM");
    let botonAtributo = document.getElementById("btnAtributo");
    let atributoTexto = document.getElementById("atributoTexto");

    if (botonAtributo && imagen) {
        botonAtributo.addEventListener("click", function() {
            let direccion = imagen.getAttribute("src");
            console.log("Dirección actual:", direccion);

            imagen.setAttribute("alt", "Automóvil Tesla");
            if (atributoTexto) {
                atributoTexto.textContent = "El atributo ALT ahora dice: Automóvil Tesla.";
            }
        });
    }

    // 5. Escuchar eventos
    let botonEvento = document.getElementById("btnEvento");
    let resultadoEvento = document.getElementById("resultadoEvento");

    if (botonEvento && resultadoEvento) {
        botonEvento.addEventListener("click", function() {
            resultadoEvento.textContent = "Has hecho clic en el botón.";
        });
    }

    let tituloEvento = document.getElementById("tituloEvento");
    if (tituloEvento) {
        tituloEvento.addEventListener("mouseover", function() {
            tituloEvento.style.color = "red";
        });
    }

    let campo = document.getElementById("campoTexto");
    let resultadoTeclado = document.getElementById("resultadoTeclado");

    if (campo && resultadoTeclado) {
        campo.addEventListener("keyup", function() {
            resultadoTeclado.textContent = "Estás escribiendo: " + campo.value;
        });
    }

    // 6. Crear e insertar elementos
    let lista = document.getElementById("listaProyectos");
    let botonAgregar = document.getElementById("btnAgregar");

    if (botonAgregar && lista) {
        botonAgregar.addEventListener("click", function() {
            let nuevoProyecto = document.createElement("li");
            nuevoProyecto.textContent = "Neuralink";
            nuevoProyecto.classList.add("list-group-item");
            lista.appendChild(nuevoProyecto);
        });
    }

    let botonEliminar = document.getElementById("btnEliminar");

    if (botonEliminar && lista) {
        botonEliminar.addEventListener("click", function() {
            if (lista.lastElementChild) {
                lista.removeChild(lista.lastElementChild);
            }
        });
    }
});