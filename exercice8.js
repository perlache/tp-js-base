 const user = { id: 1, name: "Ali", city: "Rabat" }; 
// Déstructuration 
const { name, city } = user; 
console.log(`${name} habite à ${city}`); //s'affiche Ali habite à Rabat
 
// Renommage 
const { name: fullName, ...rest } = user; 
console.log(fullName);// s'affiche ali
console.log(rest); //{ id: 1, city: 'Rabat' }