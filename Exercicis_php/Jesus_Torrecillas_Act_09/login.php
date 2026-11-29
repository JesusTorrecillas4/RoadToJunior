<?php
session_start(); // La PRIMERA línia, sempre.

require_once 'config.php';
require_once 'funcions.php';

// Array per guardar els errors.
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Recollim les dades del formulari.
    $usuari = camp('usuari');
    $clau = $_POST['clau'] ?? '';

    // Comprovem les credencials.
    $dades = comprovaCredencials($usuari, $clau);

    if ($dades === null) {
        $errors[] = 'Usuari o contrasenya incorrectes.';
    } else {

        // Generem un nou identificador de sessió.
        session_regenerate_id(true);

        // Desem les dades de l'usuari a la sessió.
        $_SESSION['usuari'] = $usuari;
        $_SESSION['nom'] = $dades['nom'];
        $_SESSION['entrada'] = date('H:i:s');

        // Redirigim a la pàgina privada.
        header('Location: privat.php');
        exit;
    }
}

$titolPagina = 'Iniciar sessió';
require 'header.php';
?>

<h2>Entra al teu compte</h2>

<!-- Mostrem els errors si n'hi ha. -->
<?php if (count($errors) > 0): ?>
    <div class="errors">
        <ul>
            <?php foreach ($errors as $error): ?>
                <li><?= $error ?></li>
            <?php endforeach; ?>
        </ul>
    </div>
<?php endif; ?>

<form action="login.php" method="post">

    <label for="usuari">Nom d'usuari</label>
    <input type="text" id="usuari" name="usuari">

    <label for="clau">Contrasenya</label>
    <input type="password" id="clau" name="clau">

    <button type="submit">Entrar</button>

</form>

<?php
require 'footer.php';
?>