function calcularDesconto(cliente, valor) {
  const regras = {
    premium: [
      {
        condicao: () => valor > 1000 && cliente.anosCadastro > 5,
        desconto: 0.20
      },
      {
        condicao: () => valor > 1000,
        desconto: 0.15
      },
      {
        condicao: () => valor > 500,
        desconto: 0.10
      },
      {
        condicao: () => true,
        desconto: 0.05
      }
    ],
    gold: [
      {
        condicao: () => valor > 1000,
        desconto: 0.10
      },
      {
        condicao: () => true,
        desconto: 0.02
      }
    ]
  };

  const regrasCliente = regras[cliente.tipo];

  if (!regrasCliente) {
    return 0;
  }

  const regraAplicada = regrasCliente.find((regra) => regra.condicao());

  return valor * regraAplicada.desconto;
}

module.exports = calcularDesconto;