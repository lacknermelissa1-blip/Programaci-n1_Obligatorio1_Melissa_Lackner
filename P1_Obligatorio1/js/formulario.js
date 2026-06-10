let formulario = document.querySelector("#formulario-sugerencia");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    let valido = validarFormulario();

    if (valido === true) {
        document.querySelector("#mensaje-exito").classList.remove("oculto");
        formulario.reset();
    }
});


function validarFormulario() {

    let hayErrores = false;

    let nombre = document.querySelector("#campo-nombre").value.trim();
    if (nombre === "") {
        document.querySelector("#error-nombre").textContent = "El nombre es obligatorio.";
        hayErrores = true;
    } else {
        document.querySelector("#error-nombre").textContent = "";
    }

    let email = document.querySelector("#campo-email").value.trim();
    if (email === "") {
        document.querySelector("#error-email").textContent = "El correo es obligatorio.";
        hayErrores = true;
    } else if (email.includes("@") === false || email.includes(".") === false) {
        document.querySelector("#error-email").textContent = "Ingresá un correo válido. Ej: nombre@correo.com";
        hayErrores = true;
    } else {
        document.querySelector("#error-email").textContent = "";
    }

    let titulo = document.querySelector("#campo-titulo").value.trim();
    if (titulo === "") {
        document.querySelector("#error-titulo").textContent = "El título de la exposición es obligatorio.";
        hayErrores = true;
    } else {
        document.querySelector("#error-titulo").textContent = "";
    }

    let museo = document.querySelector("#campo-museo").value.trim();
    if (museo === "") {
        document.querySelector("#error-museo").textContent = "El nombre del museo o galería es obligatorio.";
        hayErrores = true;
    } else {
        document.querySelector("#error-museo").textContent = "";
    }

    let campoanio = document.querySelector("#campo-anio");
    let anio = Number(campoanio.value);
    if (campoanio.value === "") {
        document.querySelector("#error-anio").textContent = "El año es obligatorio.";
        hayErrores = true;
    } else if (anio < 2020 || anio > 2030) {
        document.querySelector("#error-anio").textContent = "El año debe estar entre 2020 y 2030.";
        hayErrores = true;
    } else {
        document.querySelector("#error-anio").textContent = "";
    }

    let campoValoracion = document.querySelector("#campo-valoracion");
    let valoracion = Number(campoValoracion.value);
    if (campoValoracion.value === "") {
        document.querySelector("#error-valoracion").textContent = "La valoración es obligatoria.";
        hayErrores = true;
    } else if (valoracion < 1 || valoracion > 10) {
        document.querySelector("#error-valoracion").textContent = "La valoración debe ser un número entre 1 y 10.";
        hayErrores = true;
    } else {
        document.querySelector("#error-valoracion").textContent = "";
    }

    let tematica = document.querySelector("#campo-tematica").value;
    if (tematica === "") {
        document.querySelector("#error-tematica").textContent = "Seleccioná una temática para la exposición.";
        hayErrores = true;
    } else {
        document.querySelector("#error-tematica").textContent = "";
    }

    return !hayErrores;
}


