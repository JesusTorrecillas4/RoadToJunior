<?php

// Datos de conexión a MySQL
$servidor = "localhost";
$usuario = "root";
$password = "";
$baseDatos = "redsocial";

// Creo la conexión con la base de datos
$conexion = new mysqli(
    $servidor,
    $usuario,
    $password,
    $baseDatos
);

// Compruebo si existe algún error
if ($conexion->connect_error) {

    http_response_code(500);
    exit("Error de conexión");

}

// Permito caracteres especiales, tildes y emojis
$conexion->set_charset("utf8mb4");