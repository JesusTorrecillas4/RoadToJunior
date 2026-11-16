
// Usuarios que guardamos en localStorage
let usuarios = [
    { nombre: "Marcos", password: "12345678" },
    { nombre: "Joan", password: "9876543" },
    { nombre: "Marc", password: "12345" },
    { nombre: "Anna", password: "P@ssw0rd" }
];

localStorage.setItem("usuarios", JSON.stringify(usuarios));

// Recuperamos los usuarios del localStorage
usuarios = JSON.parse(localStorage.getItem("usuarios"));

let inputUsuario = document.getElementById("usuario");
let inputPassword = document.getElementById("password");

let mensajeUsuario = document.getElementById("mensajeUsuario");
let mensajePassword = document.getElementById("mensajePassword");

// Comprueba si existe un usuario y devuelve true o false
function existeUsuario(nombre) {
    return usuarios.some(usuario => usuario.nombre === nombre);
}

// Se ejecuta cada vez que escribimos una letra
inputUsuario.addEventListener("input", function() {

    let nombre = inputUsuario.value;

    if (existeUsuario(nombre)) {
        mensajeUsuario.textContent = "Usuario encontrado";
        mensajeUsuario.style.color = "green";
    } else {
        mensajeUsuario.textContent = "Usuario no existe";
        mensajeUsuario.style.color = "red";
    }
});

// Función flecha para comprobar la contraseña
inputPassword.addEventListener("change", () => {

    let nombre = inputUsuario.value;
    let password = inputPassword.value;

    // Buscamos un usuario con el nombre y contraseña correctos
    let usuario = usuarios.find(u =>
        u.nombre === nombre && u.password === password
    );

    if (usuario) {
        mensajePassword.textContent = "Login correcto";
        mensajePassword.style.color = "green";

        // Guardamos el usuario conectado
        sessionStorage.setItem("conectado", usuario.nombre);
        mostrarConectado(usuario.nombre);

    } else {
        mensajePassword.textContent = "Login incorrecto";
        mensajePassword.style.color = "red";
    }
});

// Muestra los datos del usuario conectado
function mostrarConectado(nombre) {

    document.getElementById("login").style.display = "none";
    document.getElementById("conectado").style.display = "block";

    document.getElementById("nombreConectado").textContent = nombre;

    // Foto de ejemplo del usuario
    document.getElementById("foto").src =
        "https://api.dicebear.com/9.x/initials/svg?seed=" +
        encodeURIComponent(nombre);
}

// Comprobamos si ya había una sesión iniciada
let usuarioGuardado = sessionStorage.getItem("conectado");

if (usuarioGuardado) {
    mostrarConectado(usuarioGuardado);
}

// Cerrar sesión
document.getElementById("cerrarSesion").addEventListener("click", function() {

    sessionStorage.removeItem("conectado");
    location.reload();
});

// Aviso al intentar abandonar la página estando conectado
window.addEventListener("beforeunload", function(evento) {

    if (sessionStorage.getItem("conectado")) {
        evento.preventDefault();
        evento.returnValue = "";
    }
});
