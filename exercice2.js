function testScope() {
  if (true) {
    var a = "var visible partout";//visible dans la fonction
    let b = "let visible ici seulement";//visible seulement dans if
  }
  console.log(a);
  console.log(b); // Pourquoi erreur ?
}

testScope();