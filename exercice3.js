function sayHello(name) { //La fonction "classique" utilise le mot-clé 'function'
return `Bonjour ${name}`; //La fonction "fléchée" (=>) est plus courte et souvent utilisée pour les callbacks
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 
console.log(sayHello("Aya"));        // Bonjour Aya
console.log(sayHelloArrow("Aya")); //Bonjour Aya