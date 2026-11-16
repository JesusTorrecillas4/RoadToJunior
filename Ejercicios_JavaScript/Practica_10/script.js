
// Seleccionamos todos los botones con la clase casilla
let casillas = document.querySelectorAll(".casilla");

// Seleccionamos el texto del turno y el botón de reiniciar
let textoTurno = document.getElementById("turno");
let reiniciar = document.getElementById("reiniciar");

// Empezamos con el jugador X
let jugador = "X";

// Controlamos si la partida ha terminado
let terminado = false;

// Recorremos todas las casillas
casillas.forEach(function(casilla) {

    // Escuchamos el evento click de cada botón
    casilla.addEventListener("click", function() {

        // Si ya tiene una marca o ha terminado, no hacemos nada
        if (casilla.textContent != "" || terminado) {
            return;
        }

        // Ponemos la marca del jugador en la casilla
        casilla.textContent = jugador;

        // Comprobamos si alguien ha ganado
        comprobarGanador();

        // Si nadie ha ganado, cambiamos el turno
        if (!terminado) {
            if (jugador == "X") {
                jugador = "O";
            } else {
                jugador = "X";
            }

            textoTurno.textContent = "Turno de " + jugador;
        }
    });
});

// Función para comprobar las combinaciones ganadoras
function comprobarGanador() {

    // Todas las combinaciones posibles para ganar
    let combinaciones = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    // Recorremos las combinaciones
    combinaciones.forEach(function(combinacion) {

        let a = combinacion[0];
        let b = combinacion[1];
        let c = combinacion[2];

        // Comprobamos si las tres casillas son iguales
        if (
            casillas[a].textContent != "" &&
            casillas[a].textContent == casillas[b].textContent &&
            casillas[b].textContent == casillas[c].textContent
        ) {
            terminado = true;
            textoTurno.textContent = "¡Ha ganado " + jugador + "!";
        }
    });

    // Comprobamos si hay empate
    if (!terminado) {
        let llenas = true;

        casillas.forEach(function(casilla) {
            if (casilla.textContent == "") {
                llenas = false;
            }
        });

        if (llenas) {
            terminado = true;
            textoTurno.textContent = "¡Empate!";
        }
    }
}

// Evento para reiniciar la partida
reiniciar.addEventListener("click", function() {

    casillas.forEach(function(casilla) {
        casilla.textContent = "";
    });

    jugador = "X";
    terminado = false;
    textoTurno.textContent = "Turno de X";
});
