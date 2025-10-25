// Déclaration d'une variable simple
const name = "Nadia";

// Récupération de l'heure actuelle (exemple : 15, 16, etc.)
const hour = new Date().getHours();

// Utilisation des backticks et de ${ } pour insérer les variables dans la chaîne
console.log(`Bonjour ${name}, il est ${hour}h`);

// Résultat attendu (selon l'heure) :
// Bonjour Nadia, il est 15h