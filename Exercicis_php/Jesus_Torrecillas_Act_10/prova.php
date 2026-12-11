<?php

require_once 'Client.php';

echo '<pre>';

// Creem dos objectes Client.
$aina = new Client('Aina', 'Puig Serra', 'aina@exemple.cat');
$marc = new Client('Marc', 'Soler', 'marc@exemple.cat');

// Mostrem els objectes.
var_dump($aina);
var_dump($marc);

// Comprovem els getters.
echo $aina->getNom() . ' / ' . $aina->getCorreu();
echo '<br><br>';

// Comprovem el nom complet.
echo $aina->nomComplet();
echo '<br>';

// Comprovem les inicials.
echo $aina->inicials();
echo '<br>';

// Comprovem si el client té telèfon.
var_dump($marc->teTelefon());

// Convertim l'objecte en un array.
print_r($aina->toArray());

// Creem un array amb les dades d'un client.
$fila = [
    'nom' => 'Laia',
    'cognoms' => 'Vidal',
    'correu' => 'laia@exemple.cat'
];

// Convertim l'array en un objecte.
$laia = Client::desDeArray($fila);

// Mostrem el nom complet i les inicials.
echo $laia->nomComplet() . ' (' . $laia->inicials() . ')';

echo '</pre>';