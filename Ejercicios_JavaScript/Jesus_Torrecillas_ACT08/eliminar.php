<?php

// Importo la conexión a la base de datos
require "conexion.php";

// Recibo el ID mediante POST
// Lo convierto en un número entero
$id = (int) ($_POST["id"] ?? 0);

// Compruebo que el ID sea válido
if ($id <= 0) {

    http_response_code(400);
    exit("ID incorrecto");

}

// Creo la consulta SQL
$sql = "DELETE FROM mensajes WHERE id = ?";

// Preparo la consulta
$stmt = $conexion->prepare($sql);

// Sustituyo el interrogante por el ID
// i significa integer (número entero)
$stmt->bind_param("i", $id);

// Ejecuto la consulta
if ($stmt->execute()) {

    echo "Mensaje eliminado";

} else {

    http_response_code(500);
    echo "Error al eliminar";

}

// Cierro la consulta y la conexión
$stmt->close();
$conexion->close();