<?php
session_start();

require_once 'config.php';
require_once 'funcions.php';

// Comprovem si l'usuari ha iniciat sessió.
if (!isset($_SESSION['usuari'])) {
    header('Location: login.php');
    exit;
}

// Llegim tots els clients guardats.
$clients = llegeixClients();

$titolPagina = 'Clients registrats';
require 'header.php';
?>

<h2>Clients registrats</h2>

<?php if (count($clients) === 0): ?>

    <!-- Mostrem un missatge si no hi ha clients. -->
    <p>Encara no hi ha cap client registrat.</p>

    <a href="<?= PAG_FORMULARI ?>">
        Registrar un client
    </a>

<?php else: ?>

    <!-- Mostrem el nombre de clients registrats. -->
    <p>Total de clients: <?= count($clients) ?></p>

    <table>
        <tr>
            <!-- Generem les capçaleres de la taula. -->
            <?php foreach (array_keys($clients[0]) as $camp): ?>
                <th><?= etiqueta($camp) ?></th>
            <?php endforeach; ?>
        </tr>

        <!-- Recorrem tots els clients. -->
        <?php foreach ($clients as $client): ?>
            <tr>
                <?php foreach ($client as $valor): ?>
                    <td><?= htmlspecialchars($valor) ?></td>
                <?php endforeach; ?>
            </tr>
        <?php endforeach; ?>
    </table>

<?php endif; ?>

<?php
require 'footer.php';
?>