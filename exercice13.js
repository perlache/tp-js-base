// Permet de définir une valeur par défaut seulement si la valeur est null ou undefined
const settings = { theme: null };
console.log(settings.theme ?? "light"); // Résultat attendu : "light"
// (car theme vaut null, donc on prend la valeur par défaut "light")


// Permet d'accéder à une propriété sans erreur si elle n'existe pas
const user2 = { profile: { email: "a@y.com" } };

// profile existe, donc on accède bien à email
console.log(user2.profile?.email); // Résultat attendu : "a@y.com"

// address n'existe pas, donc ?. empêche l'erreur et renvoie undefined
console.log(user2.address?.city); // Résultat attendu : undefined