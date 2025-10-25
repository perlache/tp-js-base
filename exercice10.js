

// Déclaration d'une fonction asynchrone
async function getUsers() {
  try {
    //  fetch() envoie une requête HTTP vers l'API
    // On attend (await) que la réponse soit reçue
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    // Conversion de la réponse en JSON
    // res.json() renvoie aussi une promesse, donc on attend à nouveau
    const data = await res.json();

    // Affiche les données récupérées dans la console
    console.log(data);
  } catch (e) {
    // Si une erreur se produit (ex : problème de connexion),
    // le bloc catch l'attrape et affiche un message d'erreur
    console.error("Erreur :", e.message);
  }
}

// Appel de la fonction pour exécuter la requête
getUsers();
