const llista = document.getElementById("llista");


fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    
        .then(response=>{
            if(!response.ok){
                throw new Error("Error HTTP", + Response.error);
            }
            return response.json();
        })
        .then(posts=>{
            posts.forEach( post =>{
                const li = document.createElement("li");
                li.textContent = post.title;
                llista.appendChild(li);
            })
        })
    .catch(error =>{
         console.log("Hi ha un error: ", error)
    });













async function carregarPost(){


    try{

        
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");

        if(!response.ok){
            throw new Error("Error HTTP", + Response.error);
        }

        const posts = await response.json();
        const llista = document.getElementById("llista");

        posts.forEach( post =>{
            const li = document.createElement("li");
            li.textContent = post.title;
            llista.appendChild(li);
        })
    }catch(error){
        console.log("Hi ha un error: ", error)
    }
}

carregarPost();