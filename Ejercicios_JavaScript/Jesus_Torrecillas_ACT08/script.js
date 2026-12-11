
const formulario = document.getElementById("formulario");
const mensajes = document.getElementById("mensajes");
const aviso = document.getElementById("aviso");


formulario.addEventListener("submit", async function(e) {

    e.preventDefault();

   
    const datos = new FormData(formulario);

    try {

        // Envío los datos al archivo PHP mediante AJAX
        const respuesta = await fetch("publicar.php", {
            method: "POST",
            body: datos
        });

        // Compruebo si la petición ha funcionado
        if (!respuesta.ok) {
            throw new Error("Error al publicar");
        }

        // Vacío los campos del formulario
        formulario.reset();

        // Actualizo las publicaciones
        await cargarMensajes();

        // Muestro un aviso
        aviso.textContent = "Mensaje publicado";

    } catch (error) {

        // Muestro el error si algo falla
        aviso.textContent = error.message;

    }

});

async function cargarMensajes() {

    // Solicito los mensajes al servidor mediante AJAX
    const respuesta = await fetch("listar.php");

    // Compruebo si la petición ha funcionado
    if (!respuesta.ok) {
        throw new Error("Error al cargar mensajes");
    }

    // Convierto la respuesta JSON en un array
    const datos = await respuesta.json();

    // Vacío el contenedor para no duplicar mensajes
    mensajes.innerHTML = "";

    // Recorro todos los mensajes del array
    datos.forEach(function(mensaje) {

        // Creo un div para cada publicación
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        // Creo el nombre del autor
        const autor = document.createElement("h3");
        autor.textContent = mensaje.autor;

        // Creo el contenido del mensaje
        const contenido = document.createElement("p");
        contenido.textContent = mensaje.contenido;

        // Creo la fecha de publicación
        const fecha = document.createElement("small");
        fecha.textContent = mensaje.fecha;

        // Creo el botón para eliminar
        const boton = document.createElement("button");
        boton.textContent = "Eliminar";
        boton.classList.add("eliminar");

        // Detecto cuando se pulsa el botón eliminar
        boton.addEventListener("click", function() {

            // Llamo a la función pasando el ID del mensaje
            eliminarMensaje(mensaje.id);

        });

        // Añado los elementos dentro de la tarjeta
        tarjeta.appendChild(autor);
        tarjeta.appendChild(contenido);
        tarjeta.appendChild(fecha);
        tarjeta.appendChild(boton);

        // Añado la tarjeta al contenedor del HTML
        mensajes.appendChild(tarjeta);

    });

}


async function eliminarMensaje(id) {

    // Creo un FormData vacío
    const datos = new FormData();

    // Añado el ID del mensaje que quiero eliminar
    datos.append("id", id);

    try {

        // Envío el ID al servidor mediante AJAX
        const respuesta = await fetch("eliminar.php", {
            method: "POST",
            body: datos
        });

        // Compruebo si la petición ha funcionado
        if (!respuesta.ok) {
            throw new Error("Error al eliminar");
        }

        // Actualizo las publicaciones
        await cargarMensajes();

        // Muestro un aviso
        aviso.textContent = "Mensaje eliminado";

    } catch (error) {

        // Muestro el error si algo falla
        aviso.textContent = error.message;

    }

}

// Cargo los mensajes cuando entro en la página
cargarMensajes().catch(function(error) {
    aviso.textContent = error.message;
});