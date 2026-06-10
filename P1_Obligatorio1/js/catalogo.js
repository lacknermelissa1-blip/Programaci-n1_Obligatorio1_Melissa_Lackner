let contenedor = document.querySelector("#contenedor-catalogo");
let inpBusqueda = document.querySelector("#busqueda");
let selectMuseo = document.querySelector("#filtro-museo");
let selectTematica = document.querySelector("#filtro-tematica");
let selectTag = document.querySelector("#filtro-tag");
let botonAplicar = document.querySelector("#boton-aplicar");
let botonLimpiar = document.querySelector("#boton-limpiar");
let mensajeSinResultados = document.querySelector("#mensaje-sin-resultados");
let contadorResultados = document.querySelector("#contador-resultados");


function renderizarLista(lista) {

    contenedor.innerHTML = "";

    contadorResultados.innerHTML = "Mostrando " + lista.length + " de " + exposiciones.length + " exposiciones";

    if (lista.length === 0) {
        mensajeSinResultados.classList.remove("oculto");
        return;
    } else {
        mensajeSinResultados.classList.add("oculto");
    }

    for (let i = 0; i < lista.length; i++) {

        let tagsHtml = generarTagsHtml(lista[i].tags);
        let estado = calcularEstadoExpo(lista[i]);

        contenedor.innerHTML +=
            `<div class='tarjeta'>
                <div class='tarjeta-estado ${estado.claseEstado}'>${estado.textoEstado}</div>
                <div class='tarjeta-dias'>${estado.textoDias}</div>
                <img class='tarjeta-imagen' src='${lista[i].imagen[0]}' alt='${lista[i].titulo}' />
                <h3 class='tarjeta-titulo'>${lista[i].titulo}</h3>
                <p class='tarjeta-museo'>${lista[i].museo}</p>
                <p class='tarjeta-artista'>${lista[i].artista}</p>
                <p class='tarjeta-fechas'>${lista[i].fechas}</p>
                <div class='tarjeta-tags'>${tagsHtml}</div>
                <a href='detalle.html?id=${lista[i].id}' class='boton-tarjeta'>Ver detalle</a>
            </div>`;
    }
}


function filtrarBusqueda() {

    let textoBuscado = inpBusqueda.value.toLowerCase();
    let arrayFiltrado = [];

    for (let i = 0; i < exposiciones.length; i++) {
        let titulo = exposiciones[i].titulo.toLowerCase();
        let artista = exposiciones[i].artista.toLowerCase();

        if (titulo.includes(textoBuscado) || artista.includes(textoBuscado)) {
            arrayFiltrado.push(exposiciones[i]);
        }
    }

    renderizarLista(arrayFiltrado);
}


function filtrarPorSelects() {

    let museoElegido = selectMuseo.value;
    let tematicaElegida = selectTematica.value;
    let tagElegido = selectTag.value;

    let arrayFiltrado = [];

    for (let i = 0; i < exposiciones.length; i++) {
        let expo = exposiciones[i];
        let pasaMuseo = true;
        let pasaTematica = true;
        let pasaTag = true;

        if (museoElegido !== "") {
            if (expo.museo !== museoElegido) {
                pasaMuseo = false;
            }
        }

        if (tematicaElegida !== "") {
            if (expo.tematica !== tematicaElegida) {
                pasaTematica = false;
            }
        }

        if (tagElegido !== "") {
            let encontrado = false;
            for (let k = 0; k < expo.tags.length; k++) {
                if (expo.tags[k] === tagElegido) {
                    encontrado = true;
                }
            }
            if (encontrado === false) {
                pasaTag = false;
            }
        }

        if (pasaMuseo === true && pasaTematica === true && pasaTag === true) {
            arrayFiltrado.push(expo);
        }
    }

    renderizarLista(arrayFiltrado);
}


function limpiarFiltros() {
    inpBusqueda.value = "";
    selectMuseo.value = "";
    selectTematica.value = "";
    selectTag.value = "";
    renderizarLista(exposiciones);
}


function llenarSelects() {

    let museos = [];
    let tematicas = [];
    let tags = [];

    for (let i = 0; i < exposiciones.length; i++) {

        let museoYaEsta = false;
        for (let j = 0; j < museos.length; j++) {
            if (museos[j] === exposiciones[i].museo) {
                museoYaEsta = true;
            }
        }
        if (museoYaEsta === false) {
            museos.push(exposiciones[i].museo);
        }

        let tematicaYaEsta = false;
        for (let j = 0; j < tematicas.length; j++) {
            if (tematicas[j] === exposiciones[i].tematica) {
                tematicaYaEsta = true;
            }
        }
        if (tematicaYaEsta === false) {
            tematicas.push(exposiciones[i].tematica);
        }

        for (let k = 0; k < exposiciones[i].tags.length; k++) {
            let tag = exposiciones[i].tags[k];

            let tagYaEsta = false;
            for (let j = 0; j < tags.length; j++) {
                if (tags[j] === tag) {
                    tagYaEsta = true;
                }
            }
            if (tagYaEsta === false) {
                tags.push(tag);
            }
        }
    }

    for (let i = 0; i < museos.length; i++) {
        selectMuseo.innerHTML += "<option value='" + museos[i] + "'>" + museos[i] + "</option>";
    }

    for (let i = 0; i < tematicas.length; i++) {
        selectTematica.innerHTML += "<option value='" + tematicas[i] + "'>" + tematicas[i] + "</option>";
    }

    for (let i = 0; i < tags.length; i++) {
        selectTag.innerHTML += "<option value='" + tags[i] + "'>" + tags[i] + "</option>";
    }
}


llenarSelects();
renderizarLista(exposiciones);

inpBusqueda.addEventListener("input", filtrarBusqueda);
botonAplicar.addEventListener("click", filtrarPorSelects);
botonLimpiar.addEventListener("click", limpiarFiltros);