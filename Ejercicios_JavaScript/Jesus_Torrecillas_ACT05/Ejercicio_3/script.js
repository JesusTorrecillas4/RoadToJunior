
// Tres parejas de imágenes
let imagenes = ["🐶", "🐱", "🐼", "🐶", "🐱", "🐼"];

let primeraCarta = null;
let segundaCarta = null;

let errores = 0;
let parejas = 0;
let tiempo = 60;
let bloqueado = false;
let terminado = false;

let intervalo;
let espera;

let tablero = document.getElementById("tablero");
let mensaje = document.getElementById("mensaje");

// Mezcla las cartas aleatoriamente
function mezclar() {
    imagenes.sort(() => Math.random() - 0.5);
}

// Crea las 6 cartas en el HTML
function crearTablero() {

    tablero.innerHTML = "";

    for (let i = 0; i < imagenes.length; i++) {

        let carta = document.createElement("button");

        carta.className = "carta";
        carta.textContent = "?";

        // Guardamos la imagen de cada carta
        carta.dataset.imagen = imagenes[i];

        carta.addEventListener("click", function() {
            descubrir(carta);
        });

        tablero.appendChild(carta);
    }
}

// Descubre una carta cuando hacemos click
function descubrir(carta) {

    if (bloqueado || terminado) return;

    // No permite pulsar una carta descubierta
    if (carta.disabled) return;

    // No permite pulsar dos veces la misma carta
    if (carta === primeraCarta) return;

    carta.textContent = carta.dataset.imagen;

    if (primeraCarta === null) {
        primeraCarta = carta;
    } else {
        segundaCarta = carta;
        comprobarPareja();
    }
}

// Comprueba si las dos cartas son iguales
function comprobarPareja() {

    if (primeraCarta.dataset.imagen === segundaCarta.dataset.imagen) {

        primeraCarta.disabled = true;
        segundaCarta.disabled = true;

        parejas++;

        primeraCarta = null;
        segundaCarta = null;

        // Si encontramos las tres parejas, ganamos
        if (parejas === 3) {
            terminado = true;
            clearInterval(intervalo);
            mensaje.textContent = "¡Has ganado!";
        }

    } else {

        errores++;
        document.getElementById("errores").textContent = errores;

        bloqueado = true;

        // Espera un segundo y vuelve a ocultar las cartas
        espera = setTimeout(function() {

            primeraCarta.textContent = "?";
            segundaCarta.textContent = "?";

            primeraCarta = null;
            segundaCarta = null;

            bloqueado = false;

        }, 1000);
    }
}

// Cuenta los 60 segundos
function iniciarTiempo() {

    intervalo = setInterval(function() {

        tiempo--;

        document.getElementById("tiempo").textContent = tiempo;

        if (tiempo <= 0) {

            clearInterval(intervalo);
            clearTimeout(espera);

            terminado = true;
            mensaje.textContent = "Game Over";

        }

    }, 1000);
}

// Inicia o reinicia el juego
function iniciarJuego() {

    clearInterval(intervalo);
    clearTimeout(espera);

    primeraCarta = null;
    segundaCarta = null;

    errores = 0;
    parejas = 0;
    tiempo = 60;

    bloqueado = false;
    terminado = false;

    document.getElementById("errores").textContent = errores;
    document.getElementById("tiempo").textContent = tiempo;
    mensaje.textContent = "";

    mezclar();
    crearTablero();
    iniciarTiempo();
}

// Botón para reiniciar
document.getElementById("reiniciar").addEventListener("click", iniciarJuego);

// Desactiva el botón derecho del ratón
document.addEventListener("contextmenu", function(evento) {
    evento.preventDefault();
});

// Comenzamos el juego
iniciarJuego();
