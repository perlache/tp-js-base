const person = { 
  name: "Aya", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + this.name); //undefined
  }, 
}; 
 
person.sayHello(); 
person.sayHelloArrow();