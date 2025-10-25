const nums = [1, 2, 3, 4, 5];
console.log(nums.find(n => n > 3)); // Résultat attendu : 4
console.log(nums.some(n => n < 0)); // Résultat attendu : false
console.log(nums.every(n => n > 0));  // Résultat attendu : true
//find pour trouve Premier élément qui correspond
//some por verifier Au moins un élément 
//every pour verifier tous les elements