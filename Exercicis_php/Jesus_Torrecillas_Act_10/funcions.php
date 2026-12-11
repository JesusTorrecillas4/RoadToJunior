<?php

/**
 * Recull un camp de text del formulari ja net d'espais.
 *
 * @param string $camp Nom del camp del formulari
 * @param string $defecte Valor si el camp no ha arribat
 * @return string El valor net
 */
function camp(string $camp, string $defecte = ''): string
{
    return trim($_POST[$camp] ?? $defecte);
}

/**
 * Converteix la clau de l'array en una etiqueta llegible.
 *
 * @param string $clau Clau de l'array
 * @return string Etiqueta per mostrar a la taula
 */
function etiqueta(string $clau): string
{
    $noms = [
        'nom' => 'Nom',
        'cognoms' => 'Cognoms',
        'naixement' => 'Data de naixement',
        'telefon' => 'Telèfon',
        'correu' => 'Correu',
        'usuari' => 'Nom d\'usuari',
        'carrer' => 'Carrer i número',
        'poblacio' => 'Població',
        'cp' => 'Codi postal',
        'tipus' => 'Tipus de client',
        'origen' => 'Com ens has conegut?',
        'butlleti' => 'Butlletí',
        'condicions' => 'Condicions',
        'codi_client' => 'Codi de client'
    ];

    return $noms[$clau] ?? ucfirst($clau);
}

/**
 * Comprova un usuari i una contrasenya contra la llista d'usuaris.
 *
 * @param string $usuari Nom d'usuari escrit al formulari
 * @param string $clau Contrasenya escrita al formulari
 * @return array|null Dades de l'usuari, o null si no són correctes
 */
function comprovaCredencials(string $usuari, string $clau): ?array
{
    // Comprovem si existeix l'usuari.
    if (!isset(USUARIS[$usuari])) {
        return null;
    }

    // Comprovem la contrasenya amb el hash.
    if (!password_verify($clau, USUARIS[$usuari]['hash'])) {
        return null;
    }

    return USUARIS[$usuari];
}

/**
 * Afegeix un client al fitxer CSV.
 *
 * @param array $client Array associatiu amb les dades del client
 * @return bool true si s'ha pogut desar
 */
function desaClientCsv(array $client): bool
{
    if (!is_dir(CARPETA_DADES)) {
        mkdir(CARPETA_DADES, 0777, true);
    }

    $esNou = !file_exists(FITXER_CSV);
    $fitxer = fopen(FITXER_CSV, 'a');

    if ($fitxer === false) {
        return false;
    }

    // La fila de capçaleres només la primera vegada.
    if ($esNou) {
        fputcsv($fitxer, array_keys($client));
    }

    fputcsv($fitxer, array_values($client));
    fclose($fitxer);

    return true;
}

/**
 * Llegeix els clients del fitxer CSV.
 *
 * @return array Llista de clients
 */
function llegeixClientsCsv(): array
{
    if (!file_exists(FITXER_CSV)) {
        return [];
    }

    $fitxer = fopen(FITXER_CSV, 'r');
    $capcaleres = fgetcsv($fitxer);

    $clients = [];

    while (($fila = fgetcsv($fitxer)) !== false) {
        $clients[] = array_combine($capcaleres, $fila);
    }

    fclose($fitxer);

    return $clients;
}

/**
 * Llegeix els clients del fitxer JSON.
 *
 * @return array Llista de clients
 */
function llegeixClientsJson(): array
{
    if (!file_exists(FITXER_JSON)) {
        return [];
    }

    $text = file_get_contents(FITXER_JSON);

    // El true fa que torni arrays associatius i no objectes.
    $clients = json_decode($text, true);

    // Si el fitxer està malmès, json_decode torna null.
    if (!is_array($clients)) {
        return [];
    }

    return $clients;
}

/**
 * Afegeix un client al fitxer JSON.
 *
 * @param array $client Dades del client
 * @return bool true si s'ha pogut desar
 */
function desaClientJson(array $client): bool
{
    // Creem la carpeta si no existeix.
    if (!is_dir(CARPETA_DADES)) {
        mkdir(CARPETA_DADES, 0777, true);
    }

    // Llegim tots els clients guardats.
    $clients = llegeixClientsJson();

    // Afegim el nou client a l'array.
    $clients[] = $client;

    // Convertim l'array a JSON.
    $text = json_encode(
        $clients,
        JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE
    );

    // Desem tots els clients al fitxer.
    return file_put_contents(FITXER_JSON, $text) !== false;
}

/* ==================================================
   ACTIVITAT 10 - OBJECTES
   ================================================== */

/**
 * Desa un objecte Client segons el format configurat.
 *
 * @param Client $client Objecte del client
 * @return bool Resultat de l'operació
 */
function desaClient(Client $client): bool
{
    // Convertim l'objecte en un array abans de desar-lo.
    $dades = $client->toArray();

    // Comprovem el format seleccionat.
    if (FORMAT_DADES === 'json') {
        return desaClientJson($dades);
    }

    return desaClientCsv($dades);
}

/**
 * Llegeix els clients desats.
 *
 * @return Client[] Llista d'objectes Client
 */
function llegeixClients(): array
{
    // Llegim les dades segons el format seleccionat.
    if (FORMAT_DADES === 'json') {
        $files = llegeixClientsJson();
    } else {
        $files = llegeixClientsCsv();
    }

    $clients = [];

    // Convertim cada array en un objecte Client.
    foreach ($files as $fila) {
        $clients[] = Client::desDeArray($fila);
    }

    return $clients;
}