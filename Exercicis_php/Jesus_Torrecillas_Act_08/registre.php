
<?php
session_start();
// Carreguem la configuració de la botiga.
require_once 'config.php';

// Definim el títol abans de carregar la capçalera.
$titolPagina = 'Crea el teu compte';

require 'header.php';
?>

<h2>Crea el teu compte</h2>

<form action="processa.php" method="post">

    <fieldset>
        <legend>Dades personals</legend>

        <label for="nom">Nom</label>
        <input type="text" id="nom" name="nom">

        <label for="cognoms">Cognoms</label>
        <input type="text" id="cognoms" name="cognoms">

        <label for="naixement">Data de naixement</label>
        <input type="date" id="naixement" name="naixement">

        <label for="telefon">Telèfon</label>
        <input type="tel" id="telefon" name="telefon">
    </fieldset>

    <fieldset>
        <legend>Dades del compte</legend>

        <label for="correu">Correu</label>
        <input type="email" id="correu" name="correu">

        <label for="usuari">Nom d'usuari (mínim <?= MIN_USUARI ?> caràcters)</label>
        <input type="text" id="usuari" name="usuari">

        <label for="clau">Contrasenya (mínim <?= MIN_CLAU ?> caràcters)</label>
        <input type="password" id="clau" name="clau">

        <label for="clau2">Repetir contrasenya</label>
        <input type="password" id="clau2" name="clau2">
    </fieldset>

    <fieldset>
        <legend>Adreça</legend>

        <label for="carrer">Carrer i número</label>
        <input type="text" id="carrer" name="carrer">

        <label for="poblacio">Població</label>
        <input type="text" id="poblacio" name="poblacio">

        <label for="cp">Codi postal</label>
        <input type="text" id="cp" name="cp">
    </fieldset>

    <fieldset>
        <legend>Preferències</legend>

        <label for="tipus">Tipus de client</label>
        <select id="tipus" name="tipus">
            <option value="">Tria una opció</option>
            <option value="particular">Particular</option>
            <option value="empresa">Empresa</option>
        </select>

        <p class="grup">Com ens has conegut?</p>

        <label class="linia">
            <input type="radio" name="origen" value="xarxes">
            Xarxes socials
        </label>

        <label class="linia">
            <input type="radio" name="origen" value="amics">
            Un amic o amiga
        </label>

        <label class="linia">
            <input type="checkbox" name="butlleti" value="si">
            Vull rebre ofertes
        </label>

        <label class="linia">
            <input type="checkbox" name="condicions" value="si">
            Accepto les condicions
        </label>
    </fieldset>

    <button type="submit">Crear el compte</button>

</form>

<?php
// Carreguem el peu de pàgina.
require 'footer.php';
?>
