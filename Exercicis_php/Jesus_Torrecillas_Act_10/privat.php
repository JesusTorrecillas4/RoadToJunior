<?php
session_start();

require_once 'config.php';
require_once 'funcions.php';

// Comprovem si l'usuari ha iniciat sessió.
if (!isset($_SESSION['usuari'])) {
    header('Location: login.php');
    exit;
}

$titolPagina = 'La teva area privada';
require 'header.php';
?>

<h2>Hola, <?= htmlspecialchars($_SESSION['nom']) ?></h2>

<p>Has entrat a les
    <strong><?= $_SESSION['entrada'] ?></strong>.
</p>

<!-- Mostrem les dades guardades a la sessió. -->
<table>
    <?php foreach ($_SESSION as $clau => $valor): ?>
        <tr>
            <th><?= htmlspecialchars($clau) ?></th>
            <td><?= htmlspecialchars($valor) ?></td>
        </tr>
    <?php endforeach; ?>
</table>

<a class="tornar" href="sortir.php">Tancar la sessio</a>

<?php
require 'footer.php';
?>