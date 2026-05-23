// app.js


// Seleccionar elementos del DOM
const inputNota = document.getElementById("inputNota");

const btnAgregar = document.querySelector("#btnAgregar");

const listaNotas = document.getElementById("listaNotas");


// Verificar en consola
console.log(inputNota);
console.log(btnAgregar);
console.log(listaNotas);


// Arreglo para guardar notas
let notas = [];


// Función para guardar en Local Storage
function guardarNotas() {

    localStorage.setItem(
        "notas",
        JSON.stringify(notas)
    );

    console.log("Notas guardadas");
}


// Función para crear una nota
function crearNota(textoNota) {

    // Crear li
    const li = document.createElement("li");

    // Agregar texto
    li.textContent = textoNota + " ";


    // Crear botón eliminar
    const btnEliminar = document.createElement("button");

    btnEliminar.textContent = "Eliminar";


    // Evento eliminar
    btnEliminar.addEventListener("click", () => {

        // Eliminar li
        listaNotas.removeChild(li);

        console.log("Nota eliminada");


        // Eliminar del arreglo
        notas = notas.filter(
            nota => nota !== textoNota
        );

        // Guardar cambios
        guardarNotas();
    });


    // Agregar botón al li
    li.appendChild(btnEliminar);

    // Agregar li a la ul
    listaNotas.appendChild(li);

    console.log("Nota agregada");
}


// Evento del botón agregar
btnAgregar.addEventListener("click", () => {

    // Obtener texto del input
    const textoNota = inputNota.value.trim();


    // Validar input vacío
    if (textoNota === "") {

        alert("Escribe una nota");

        return;
    }


    // Guardar en arreglo
    notas.push(textoNota);


    // Crear nota en pantalla
    crearNota(textoNota);


    // Guardar en Local Storage
    guardarNotas();


    // Limpiar input
    inputNota.value = "";


    // Volver al input
    inputNota.focus();
});


// Cargar notas guardadas
const notasGuardadas = localStorage.getItem("notas");


// Verificar si existen notas
if (notasGuardadas) {

    // Convertir JSON a arreglo
    notas = JSON.parse(notasGuardadas);


    // Mostrar notas en pantalla
    notas.forEach(nota => {

        crearNota(nota);
    });

    console.log("Notas cargadas:", notas.length);
}