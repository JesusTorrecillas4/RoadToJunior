
let imagen = document.getElementById("imagen");
let descripcion = document.getElementById("descripcion");
let popup = document.getElementById("popup");

// Array con las 10 imágenes y sus descripciones
let fotos = [
    { ruta: "imagenes/foto1.jpg", texto: "Foto número 1" },
    { ruta: "imagenes/foto2.jpg", texto: "Foto número 2" },
    { ruta: "imagenes/foto3.jpg", texto: "Foto número 3" },
    { ruta: "imagenes/foto4.jpg", texto: "Foto número 4" },
    { ruta: "imagenes/foto5.jpg", texto: "Foto número 5" },
    { ruta: "imagenes/foto6.jpg", texto: "Foto número 6" },
    { ruta: "imagenes/foto7.jpg", texto: "Foto número 7" },
    { ruta: "imagenes/foto8.jpg", texto: "Foto número 8" },
    { ruta: "imagenes/foto9.jpg", texto: "Foto número 9" },
    { ruta: "imagenes/foto10.jpg", texto: "Foto número 10" }
];

let posicion = 0;

// Click: cambia a otra foto aleatoria
imagen.addEventListener("click", function() {

    let nuevaPosicion;

    do {
        nuevaPosicion = Math.floor(Math.random() * fotos.length);
    } while (nuevaPosicion === posicion);

    posicion = nuevaPosicion;

    imagen.src = fotos[posicion].ruta;

    // Actualizamos el texto si está visible
    popup.textContent = fotos[posicion].texto;
    descripcion.textContent = fotos[posicion].texto;
});

// Mouseover: aumenta la foto y muestra el popup
imagen.addEventListener("mouseover", function() {

    imagen.style.transform = "scale(1.2)";

    popup.style.display = "block";
    popup.textContent = fotos[posicion].texto;

    descripcion.textContent = "";
});

// Mouseout: devuelve la foto a su tamaño original
imagen.addEventListener("mouseout", function() {

    imagen.style.transform = "scale(1)";

    popup.style.display = "none";

    // Mostramos la descripción debajo
    descripcion.textContent = fotos[posicion].texto;
});
