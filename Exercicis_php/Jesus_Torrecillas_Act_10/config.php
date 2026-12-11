<?php
/**
 * Configuració general del projecte.
 * Aquest fitxer NO escriu res a la pantalla.
 */

// Dades de la botiga
const BOTIGA_NOM = 'BotigaMolona';
const BOTIGA_LEMA = 'La teva botiga molona';
const BOTIGA_CORREU = 'info@botigamolona.cat';

// Regles de validació
const MIN_USUARI = 4;
const MIN_CLAU = 6;

// Rutes
const FULL_ESTILS = 'estils.css';
const PAG_FORMULARI = 'registre.php';

// Llista d'usuaris amb les contrasenyes hashejades.
const USUARIS = [
    'jesus' => [
        'nom' => 'jesus torrecillas',
        'hash' => '$2y$10$VLdpiVDGwMm9MxUseuXaLOEY5vL.KDZvtk8.AC6/W4hsr7z.z.NGW',
    ],
    'marc' => [
        'nom' => 'Marc Soler',
        'hash' => '$2y$10$z0JVMT2jIWamVoXYjzbbjuorI8pydcRxEsVvNGT6XZG.Xb3TG0rXO',
    ],
];

// Rutes dels fitxers de dades.
const CARPETA_DADES = 'dades';
const FITXER_CSV = 'dades/clients.csv';
const FITXER_JSON = 'dades/clients.json';

// Quin format es fa servir per desar: 'csv' o 'json'.
const FORMAT_DADES = 'csv';