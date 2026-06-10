let parametros = new URLSearchParams(window.location.search);
let identificador = parametros.get("id");
let expo = exposiciones[identificador];
let contenedor = document.querySelector("#contenedor-detalle");

let tagsHtml = generarTagsHtml(expo.tags);
let estado = calcularEstadoExpo(expo);

let badgeCupos;
if (expo.visitantes < expo.capacidad) {
    badgeCupos = "<span class='badge-cupos cupos-si'>Cupos disponibles</span>";
} else {
    badgeCupos = "<span class='badge-cupos cupos-no'>Sin cupos disponibles</span>";
}

let badgeNiños;
if (expo.aceptaNiños === true) {
    badgeNiños = "<p>Para toda la familia 𐦂𖨆𐀪𖠋</p>";
} else {
    badgeNiños = "<p>Entrada +13</p>";
}

contenedor.innerHTML =
    `<div class="detalle-encabezado">
        <h1 class="detalle-titulo">${expo.titulo}</h1>
        <span class="detalle-estado ${estado.claseEstado}">${estado.textoEstado}</span>
    </div>

    <div class="detalle-layout">
        <div class="detalle-imagen">
            <img class="detalle-img" id="img-principal" src="${expo.imagen[0]}" alt="${expo.titulo}" />
        </div>

        <div class="detalle-info">
            <h2 class="detalle-subtitulo">Información general</h2>
            <div class="detalle-meta">
                <p><strong>Museo: </strong>${expo.museo}</p>
                <p><strong>Artista: </strong>${expo.artista}</p>
                <p><strong>Temática: </strong>${expo.tematica}</p>
                <p><strong>Descripción: </strong>${expo.descripcion}</p>
            </div>
            <div class="detalle-fechas">
                <p><strong>Duración: </strong>${expo.fechas}</p>
                <p><strong>Estado: </strong>${estado.textoDias}</p>
                <div class="detalle-ocupacion">
                    <p><strong>Visitantes: </strong>${expo.visitantes} / ${expo.capacidad}</p>
                    ${badgeCupos}
                </div>
                <div class="familyFriendly">${badgeNiños}</div>
                <div class="div-tags-detalle">
                    <p><strong>Conceptos clave: </strong></p>
                    <div class="detalle-tags tarjeta-tags">${tagsHtml}</div>
                </div>
            </div>
        </div>
    </div>
    <div id="galeria"></div>`;

mostrarGaleria();
mostrarRelacionadas();


function mostrarGaleria() {

    let galeriaHtml = "<div class='galeria-miniaturas'>";

    for (let i = 0; i < expo.imagen.length; i++) {
        galeriaHtml += "<img src='" + expo.imagen[i] + "' class='miniatura' />";
    }

    galeriaHtml += "</div>";

    document.querySelector("#galeria").innerHTML = galeriaHtml;

    let miniaturas = document.querySelectorAll(".miniatura");

    for (let i = 0; i < miniaturas.length; i++) {
        miniaturas[i].addEventListener("click", function() {

            document.querySelector("#img-principal").src = this.src;

            for (let j = 0; j < miniaturas.length; j++) {
                miniaturas[j].classList.remove("activa");
            }

            this.classList.add("activa");
        });
    }
}


function mostrarRelacionadas() {
    let contenedorRel = document.querySelector("#contenedor-relacionadas");
    let relacionadas = [];

    for (let i = 0; i < exposiciones.length; i++) {
        let otra = exposiciones[i];

        if (otra.id !== expo.id) {
            if (otra.tematica === expo.tematica || otra.museo === expo.museo) {
                relacionadas.push(otra);
            }
        }
    }

    if (relacionadas.length === 0) {
        contenedorRel.innerHTML = "<p>No hay exposiciones relacionadas.</p>";
        return;
    }

    let html = "";
    for (let i = 0; i < relacionadas.length; i++) {
        html += generarTarjeta(relacionadas[i]);
    }

    contenedorRel.innerHTML = html;
}