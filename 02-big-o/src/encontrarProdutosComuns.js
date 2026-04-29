function encontrarProdutosComuns(listaA, listaB) {
  const setB = new Set(listaB);
  const comuns = [];

  for (let i = 0; i < listaA.length; i++) {
    if (setB.has(listaA[i])) {
      comuns.push(listaA[i]);
    }
  }

  return comuns;
}

module.exports = encontrarProdutosComuns;