<?php
session_start();

require_once 'config.php';
require_once 'Client.php';
require_once 'funcions.php';

// Comprovem si l'usuari ha iniciat sessió.
if (!isset($_SESSION['usuari'])) {
    header('Location: login.php');
    exit;
}

// Llegim tots els clients guardats com a objectes.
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
            <th>Inicials</th>
            <th>Nom complet</th>
            <th>Correu</th>
            <th>Poblacio</th>
        </tr>

        <!-- Recorrem tots els objectes Client. -->
        <?php foreach ($clients as $client): ?>
            <tr>
                <td><?= htmlspecialchars($client->inicials()) ?></td>

                <td><?= htmlspecialchars($client->nomComplet()) ?></td>

                <td><?= htmlspecialchars($client->getCorreu()) ?></td>

                <td><?= htmlspecialchars($client->getPoblacio()) ?></td>
            </tr>
        <?php endforeach; ?>
    </table>

<?php endif; ?>

<?php
require 'footer.php';
?>