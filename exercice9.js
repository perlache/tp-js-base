const p = new Promise((resolve) => { //qui prend du temps)
  setTimeout(() => resolve("Opération terminée !"), 2000);//2s 
}); 
 
p.then(result => console.log(result)); 