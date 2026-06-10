let imagenesSlider = [
    "img/slide1.png",
    "img/slide2.jpg",
    "img/slide3.jpg",
    "img/slide4.jpg"
];

let exposiciones = [

    {
        id: 0,
        titulo: "Formas en el vacío",
        descripcion: "Una exploración de la escultura abstracta contemporánea a través de materiales industriales y orgánicos.",
        museo: "Museo Nacional de Artes Visuales",
        artista: "Carmen Ibáñez",
        tematica: "Escultura",
        visitantes: 180,
        capacidad: 300,
        fechas: "10/03/26 - 20/07/26",
        fechaInicio: "2026-03-10",
        fechaFin: "2026-07-20",
        aceptaNiños: true,
        tags: ["abstracto", "escultura", "instalación", "contemporáneo"],
        imagen: ["img/expo1.jpg", "img/expo1.1.avif", "img/expo1.2.avif", "img/expo1.3.avif", "img/expo1.4.avif"]
    },

    {
        id: 1,
        titulo: "Luz del Sur",
        descripcion: "Fotografías de paisajes patagónicos que capturan la luz natural en sus momentos más extremos.",
        museo: "Centro de Fotografía de Montevideo",
        artista: "Matías Corrales",
        tematica: "Fotografía",
        visitantes: 420,
        capacidad: 450,
        fechas: "15/01/26 - 30/06/26",
        fechaInicio: "2026-01-15",
        fechaFin: "2026-06-30",
        aceptaNiños: true,
        tags: ["fotografía", "naturaleza", "paisaje"],
        imagen: ["img/expo2.jpg", "img/expo2.1.jpg", "img/expo2.2.jpg", "img/expo2.3.jpg", "img/expo2.4.jpg"]
    },

    {
        id: 2,
        titulo: "El cuerpo como archivo",
        descripcion: "Pinturas de gran formato que reflexionan sobre la memoria corporal y la identidad cultural latinoamericana.",
        museo: "Museo Nacional de Artes Visuales",
        artista: "Valeria Ríos",
        tematica: "Pintura",
        visitantes: 95,
        capacidad: 250,
        fechas: "01/05/26 - 15/09/26",
        fechaInicio: "2026-05-01",
        fechaFin: "2026-09-15",
        aceptaNiños: true,
        tags: ["pintura", "identidad", "latinoamérica", "figurativo"],
        imagen: ["img/expo3.jpg", "img/expo3.1.jpg", "img/expo3.2.jpg", "img/expo3.3.jpg", "img/expo3.4.jpg"]
    },

    {
        id: 3,
        titulo: "Circuitos invisibles",
        descripcion: "Arte digital e interactivo que explora la relación entre el ser humano y las redes de datos.",
        museo: "Espacio de Arte Contemporáneo",
        artista: "Diego Ferraro",
        tematica: "Arte digital",
        visitantes: 310,
        capacidad: 320,
        fechas: "20/02/26 - 02/06/26",
        fechaInicio: "2026-02-20",
        fechaFin: "2026-06-02",
        aceptaNiños: false,
        tags: ["digital", "interactivo", "tecnología", "contemporáneo"],
        imagen: ["img/expo4.jpg", "img/expo4.1.jpg", "img/expo4.2.jpg", "img/expo4.3.jpg", "img/expo4.4.jpg"]
    },

    {
        id: 4,
        titulo: "Barro y tiempo",
        descripcion: "Cerámica ancestral de comunidades indígenas del norte uruguayo, diálogo entre tradición y presente.",
        museo: "Museo del Gaucho y la Moneda",
        artista: "Rosa Mamani",
        tematica: "Escultura",
        visitantes: 60,
        capacidad: 200,
        fechas: "15/06/26 - 30/11/26",
        fechaInicio: "2026-06-15",
        fechaFin: "2026-11-30",
        aceptaNiños: true,
        tags: ["cerámica", "indígena", "tradición", "escultura"],
        imagen: ["img/expo5.jpg", "img/expo5.1.jpg", "img/expo5.2.jpg", "img/expo5.3.jpg", "img/expo5.4.jpg"]
    },

    {
        id: 5,
        titulo: "Retratos del olvido",
        descripcion: "Serie fotográfica en blanco y negro sobre edificios abandonados de Montevideo y sus historias.",
        museo: "Centro de Fotografía de Montevideo",
        artista: "Lucía Pedrosa",
        tematica: "Fotografía",
        visitantes: 275,
        capacidad: 300,
        fechas: "01/04/26 - 31/08/26",
        fechaInicio: "2026-04-01",
        fechaFin: "2026-08-31",
        aceptaNiños: true,
        tags: ["fotografía", "urbano", "memoria", "blanco y negro"],
        imagen: ["img/expo6.jpg", "img/expo6.1.jpg", "img/expo6.2.jpg", "img/expo6.3.jpg", "img/expo6.4.jpg"]
    },

    {
        id: 6,
        titulo: "Geometría tropical",
        descripcion: "Pinturas abstractas con influencia del muralismo brasileño y el arte cinético venezolano.",
        museo: "Espacio de Arte Contemporáneo",
        artista: "André Monteiro",
        tematica: "Pintura",
        visitantes: 190,
        capacidad: 280,
        fechas: "25/03/26 - 30/05/26",
        fechaInicio: "2026-03-25",
        fechaFin: "2026-07-05",
        aceptaNiños: false,
        tags: ["abstracto", "geometría", "color", "muralismo"],
        imagen: ["img/expo7.jpg", "img/expo7.1.jpg", "img/expo7.2.jpg", "img/expo7.3.jpg", "img/expo7.4.jpg"]
    },

    {
        id: 7,
        titulo: "Datos sensibles",
        descripcion: "Instalación interactiva donde los visitantes generan la obra en tiempo real a partir de su movimiento.",
        museo: "Espacio de Arte Contemporáneo",
        artista: "Sofía Blank",
        tematica: "Arte digital",
        visitantes: 500,
        capacidad: 500,
        fechas: "10/01/26 - 30/05/26",
        fechaInicio: "2026-01-10",
        fechaFin: "2026-05-30",
        aceptaNiños: false,
        tags: ["digital", "instalación", "interactivo", "participativo"],
        imagen: ["img/expo8.jpg", "img/expo8.1.jpg", "img/expo8.2.jpg", "img/expo8.3.jpg", "img/expo8.4.jpg"]
    },

    {
        id: 8,
        titulo: "Mar adentro",
        descripcion: "Pinturas al óleo de gran escala inspiradas en el Río de la Plata y sus diferentes estados de ánimo.",
        museo: "Museo Nacional de Artes Visuales",
        artista: "Ignacio Sosa",
        tematica: "Pintura",
        visitantes: 130,
        capacidad: 350,
        fechas: "10/04/26 - 20/07/26",
        fechaInicio: "2026-07-01",
        fechaFin: "2026-12-15",
        aceptaNiños: true,
        tags: ["óleo", "paisaje", "río", "figurativo"],
        imagen: ["img/expo9.jpg", "img/expo9.1.jpg", "img/expo9.2.jpg", "img/expo9.3.jpg", "img/expo9.4.jpg"]
    },

    {
        id: 9,
        titulo: "Microorganismos",
        descripcion: "Fotografía científica ampliada a escala monumental que revela la belleza de lo invisible al ojo humano.",
        museo: "Centro de Fotografía de Montevideo",
        artista: "Alejandra Font",
        tematica: "Fotografía",
        visitantes: 88,
        capacidad: 180,
        fechas: "01/06/26 - 20/10/26",
        fechaInicio: "2026-06-01",
        fechaFin: "2026-10-20",
        aceptaNiños: true,
        tags: ["fotografía", "ciencia", "naturaleza", "macro"],
        imagen: ["img/expo10.jpg", "img/expo10.1.jpg", "img/expo10.2.jpg", "img/expo10.3.jpg", "img/expo10.4.jpg"]
    },

    {
        id: 10,
        titulo: "Tejido urbano",
        descripcion: "Esculturas en acero y textiles reciclados que reconstruyen fragmentos arquitectónicos de barrios populares.",
        museo: "Museo del Gaucho y la Moneda",
        artista: "Paula Nieto",
        tematica: "Escultura",
        visitantes: 260,
        capacidad: 260,
        fechas: "10/04/26 - 20/07/26",
        fechaInicio: "2026-04-10",
        fechaFin: "2026-07-20",
        aceptaNiños: false,
        tags: ["escultura", "urbano", "reciclado", "comunidad"],
        imagen: ["img/expo11.jpg", "img/expo11.1.jpg", "img/expo11.2.jpg", "img/expo11.3.jpg", "img/expo11.4.jpg"]
    },

    {
        id: 11,
        titulo: "Algoritmos del sueño",
        descripcion: "Obra generativa que usa inteligencia artificial para crear imágenes oníricas a partir de textos de los visitantes.",
        museo: "Espacio de Arte Contemporáneo",
        artista: "Tomás Vera",
        tematica: "Arte digital",
        visitantes: 145,
        capacidad: 400,
        fechas: "10/08/26 - 30/01/27",
        fechaInicio: "2026-08-10",
        fechaFin: "2027-01-30",
        aceptaNiños: true,
        tags: ["digital", "IA", "generativo", "interactivo"],
        imagen: ["img/expo12.jpg", "img/expo12.1.jpg", "img/expo12.2.jpg", "img/expo12.3.jpg", "img/expo12.4.jpg"]
    }
];


function generarTarjeta(expo) {
    let estado = calcularEstadoExpo(expo);
    let tagsHtml = generarTagsHtml(expo.tags);

    return `
        <div class='tarjeta'>
            <div class='tarjeta-estado ${estado.claseEstado}'>${estado.textoEstado}</div>
            <div class='tarjeta-dias'>${estado.textoDias}</div>
            <img class='tarjeta-imagen' src='${expo.imagen[0]}' alt='${expo.titulo}' />
            <h3 class='tarjeta-titulo'>${expo.titulo}</h3>
            <p class='tarjeta-museo'>${expo.museo}</p>
            <p class='tarjeta-artista'>${expo.artista}</p>
            <p class='tarjeta-fechas'>${expo.fechaInicio} — ${expo.fechaFin}</p>
            <div class='tarjeta-tags'>${tagsHtml}</div>
            <a href='detalle.html?id=${expo.id}' class='boton-tarjeta'>Ver detalle</a>
        </div>
    `;
}


function calcularEstadoExpo(expo) {
    let hoy = new Date();
    let fechaInicio = new Date(expo.fechaInicio + "T00:00:00");
    let fechaFin = new Date(expo.fechaFin + "T00:00:00");

    if (hoy < fechaInicio) {
        let dias = Math.floor((fechaInicio - hoy) / (1000 * 60 * 60 * 24));
        return { textoEstado: "Próximamente", claseEstado: "estado-proximo", textoDias: "Empieza en " + dias + " días" };
    } else if (hoy <= fechaFin) {
        let dias = Math.floor((fechaFin - hoy) / (1000 * 60 * 60 * 24));
        return { textoEstado: "Abierta", claseEstado: "estado-disponible", textoDias: "Quedan " + dias + " días" };
    } else {
        return { textoEstado: "Finalizada", claseEstado: "estado-finalizado", textoDias: "Ya terminó" };
    }
}


function generarTagsHtml(tags) {
    let tagsHtml = "";
    for (let i = 0; i < tags.length; i++) {
        tagsHtml += "<span class='tag'>" + tags[i] + "</span>";
    }
    return tagsHtml;
}