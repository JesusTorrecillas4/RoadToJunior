<?php

// Importo la conexión a la base de datos
require "conexion.php";

// Indico que voy a devolver datos en formato JSON
header("Content-Type: application/json; charset=utf-8");

// Creo la consulta SQL
// DESC ordena del más reciente al más antiguo
$sql = "SELECT * FROM mensajes
        ORDER BY fecha DESC, id DESC";

// Ejecuto la consulta
$resultado = $conexion->query($sql);

// Compruebo si ha ocurrido algún error
if (!$resultado) {

    http_response_code(500);
    echo json_encode(["error" => "Error al listar"]);
    exit;

}

// Creo un array vacío
$mensajes = [];

// Recorro las filas obtenidas de la base de datos
while ($fila = $resultado->fetch_assoc()) {

    // Añado cada fila al array
    $mensajes[] = $fila;

}

// Convierto el array a JSON y lo envío a JavaScript
echo json_encode($mensajes);

// Cierro la conexión
$conexion->close();