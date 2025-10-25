//  SPREAD (...) : "déplie" les éléments d'un tableau ou d'un objet
const arr1 = [1, 2];

// On crée un nouveau tableau en ajoutant 3 et 4 à la suite
const arr2 = [...arr1, 3, 4];
console.log(arr2); // Résultat attendu : [1, 2, 3, 4]

// REST (...) : "regroupe" plusieurs valeurs en un seul tableau
function sum(...numbers) {
  // reduce additionne tous les éléments du tableau
  return numbers.reduce((a, b) => a + b, 0);
}

// Appel de la fonction avec plusieurs nombres
console.log(sum(1, 2, 3, 4)); // Résultat attendu : 10