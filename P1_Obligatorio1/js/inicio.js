let slider = document.querySelector("#imagen");
let indice = 0;
let intervalo;

function mostrarImagen() {
    slider.src = imagenesSlider[indice];
}

function avanzar() {
    if (indice === imagenesSlider.length - 1) {
        indice = 0;
    } else {
        indice++;
    }
    mostrarImagen();
}

function atras() {
    if (indice === 0) {
        indice = imagenesSlider.length - 1;
    } else {
        indice--;
    }
    mostrarImagen();
}

function iniciarSlider() {
    intervalo = setInterval(avanzar, 2000);
}

function pausarSlider() {
    clearInterval(intervalo);
}

mostrarImagen();

document.querySelector("#anterior").addEventListener("click", atras);
document.querySelector("#siguiente").addEventListener("click", avanzar);
slider.addEventListener("mouseenter", pausarSlider);
slider.addEventListener("mouseleave", iniciarSlider);

iniciarSlider();


function mostrarCuentaRegresiva() {

    let contenedor = document.getElementById("contenedor-cuenta-regresiva");
    let hoy = new Date();
    let proximaExpo = null;

    for (let i = 0; i < exposiciones.length; i++) {

        let fechaInicio = new Date(exposiciones[i].fechaInicio);

        if (fechaInicio > hoy) {

            if (proximaExpo === null) {
                proximaExpo = exposiciones[i];
            } else {
                let fechaProxima = new Date(proximaExpo.fechaInicio);
                if (fechaInicio < fechaProxima) {
                    proximaExpo = exposiciones[i];
                }
            }
        }
    }

    if (proximaExpo !== null) {

        let fechaProximaFinal = new Date(proximaExpo.fechaInicio);
        let diferenciaMilisegundos = fechaProximaFinal - hoy;
        let diasRestantes = Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24));

        contenedor.innerHTML =
            "<p class='proxima-expo-nombre'>" + proximaExpo.titulo + "</p>" +
            "<p class='proxima-expo-dias'>" + diasRestantes + " días</p>" +
            "<p class='proxima-expo-subtexto'>para la próxima apertura · " + proximaExpo.museo + "</p>";

    } else {
        contenedor.innerHTML = "<p class='proxima-expo-subtexto'>No hay próximas aperturas programadas.</p>";
    }
}


function mostrarDestacadas() {
    let contenedor = document.getElementById("contenedor-destacadas");

    let copia = [];
    for (let i = 0; i < exposiciones.length; i++) {
        copia.push(exposiciones[i]);
    }

    for (let i = copia.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = copia[i];
        copia[i] = copia[j];
        copia[j] = temp;
    }

    let html = "";
    for (let i = 0; i < 3; i++) {
        html += generarTarjeta(copia[i]);
    }

    contenedor.innerHTML = html;
}


function mostrarUltimas() {
    let contenedor = document.getElementById("contenedor-ultimas");

    let copia = [];
    for (let i = 0; i < exposiciones.length; i++) {
        copia.push(exposiciones[i]);
    }

    copia.sort(function(a, b) {
        return new Date(b.fechaInicio) - new Date(a.fechaInicio);
    });

    let html = "";
    for (let i = 0; i < 3; i++) {
        html += generarTarjeta(copia[i]);
    }

    contenedor.innerHTML = html;
}


mostrarCuentaRegresiva();
mostrarDestacadas();
mostrarUltimas();