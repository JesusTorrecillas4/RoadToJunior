// Obtengo la tarjeta del HTML
const tarjeta = document.getElementById("tarjeta");

// Obtengo todas las cajas
const cajas = document.querySelectorAll(".caja");

// Cuando empiezo a arrastrar la tarjeta
tarjeta.addEventListener("dragstart", (e) => {

    // Guardo el ID de la tarjeta que estoy arrastrando
    e.dataTransfer.setData("text/plain", tarjeta.id);

});

// Recorro todas las cajas
cajas.forEach((caja) => {

    // Permito soltar elementos dentro de la caja
    caja.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    // Cuando suelto la tarjeta dentro de la caja
    caja.addEventListener("drop", (e) => {
        e.preventDefault();

        // Recupero el ID que había guardado
        const id = e.dataTransfer.getData("text/plain");

        // Busco la tarjeta mediante su ID
        const elemento = document.getElementById(id);

        // Muevo la tarjeta dentro de la caja
        caja.appendChild(elemento);
    });

});