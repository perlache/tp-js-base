// Définition de la liste de produits sous forme d’un tableau d’objets
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

//  Création d’un objet Date représentant la date du jour
const aujourdHui = new Date();

// Filtrer les produits valides (dont la date d’expiration est postérieure à aujourd’hui)
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);

//  Calculer le total des prix des produits valides
const total = valides.reduce((somme, produit) => somme + produit.prix, 0);
//  Afficher le résultat formaté dans la console
console.log("Produits valides :", valides);
console.log("Total :", total, "DH");