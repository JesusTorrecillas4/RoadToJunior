const formulari = document.getElementById("formulari");
const inputNom = document.getElementById("nom");
const resultat = document.getElementById("resultat");

formulari.addEventListener("submit", async function (e) {
    e.preventDefault();

    const poke = inputNom.value.trim().toLowerCase();
    if (poke === "") return;

    resultat.textContent = "Cargando...";

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke}`);

        if (!response.ok) {
            throw new Error("Pokémon no encontrado (" + response.status + ")");
        }

        const data = await response.json();
        
        resultat.innerHTML =
            "<h2>" + data.name + "</h2>" +
            "<img src='" + data.sprites.front_default + "' alt='" + data.name + "'>" +
            "<p>Altura: " + data.height + "</p>" +
            "<p>Peso: " + data.weight + "</p>" +
            "<p>Tipos: " + data.types.map(t => t.type.name).join(", ") + "</p>";

            
    } catch (error) {
        resultat.textContent = "Error: " + error.message;
        console.log("Hi ha un error: ", error);
    }
});