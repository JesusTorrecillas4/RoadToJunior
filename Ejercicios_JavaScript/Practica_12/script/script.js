const formulari = document.getElementById("formulari");
const inputNom = document.getElementById("nom");
const inputEmail = document.getElementById("email");


formulari.addEventListener("submit", async function(e){

    e.preventDefault();

    const dades = {
        nom: document.getElementById("nom").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    //Mostrar les dades
    console.log(dades);
    console.log(JSON.stringify(dades));

    //enviar en POST
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
        {
            method: "POST",
            header:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(dades)
        }
    );

    const resultat = await response.json();
    console.log("Resposta: ", resultat);
});