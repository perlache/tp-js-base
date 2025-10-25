const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));//s'affic he [ 2, 4, 6, 8, 10 ]

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));//[ 2, 4 ]

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));//15
