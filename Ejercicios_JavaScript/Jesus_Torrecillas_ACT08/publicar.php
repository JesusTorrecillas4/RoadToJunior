<?php

// Importo la conexión a la base de datos
require "conexion.php";

// Recibo los datos enviados mediante POST
$autor = trim($_POST["autor"] ?? "");
$contenido = trim($_POST["contenido"] ?? "");

// Compruebo que los campos sean válidos
if ($autor === "" || $contenido === "" ||
    mb_strlen($autor) > 50 ||
    mb_strlen($contenido) > 280) {

    http_response_code(400);
    exit("Datos incorrectos");

}

// Creo la consulta SQL
$sql = "INSERT INTO mensajes (autor, contenido)
        VALUES (?, ?)";

// Preparo la consulta
$stmt = $conexion->prepare($sql);

// Sustituyo los interrogantes por los datos
// ss significa que los dos valores son strings
$stmt->bind_param("ss", $autor, $contenido);

// Ejecuto la consulta
if ($stmt->execute()) {

    echo "Mensaje publicado";

} else {

    http_response_code(500);
    echo "Error al publicar";

}

// Cierro la consulta y la conexión
$stmt->close();
$conexion->close();