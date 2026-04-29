class Pedido {
  constructor({ id, itens, clienteEmail }) {
    this.id = id;
    this.itens = itens;
    this.clienteEmail = clienteEmail;
    this.status = 'pendente';
  }

  validar() {
    if (!this.itens || this.itens.length === 0) {
      throw new Error('Pedido sem itens');
    }
  }

  calcularTotal() {
    let total = this.itens.reduce(
      (acc, item) => acc + item.preco * item.quantidade,
      0
    );

    if (total > 1000) {
      total *= 0.9;
    }

    return total;
  }

  marcarComoPago() {
    this.status = 'pago';
  }
}

class VendasRepository {
  async salvar(pedido) {
    console.log(`Salvando pedido ${pedido.id}...`);
  }
}

class NotificadorService {
  async enviarConfirmacao(email) {
    console.log(`Enviando e-mail para ${email}...`);
  }
}

class SistemaDeVendas {
  constructor(
    vendasRepository = new VendasRepository(),
    notificadorService = new NotificadorService()
  ) {

    this.vendasRepository = vendasRepository;
    this.notificadorService = notificadorService;
  }

  async processarVenda(pedidoData) {
    const pedido = new Pedido(pedidoData);

    pedido.validar();
    const total = pedido.calcularTotal();
    pedido.marcarComoPago();

    const pedidoFinal = {
      ...pedido,
      total,
    };

    await this.vendasRepository.salvar(pedidoFinal);
    await this.notificadorService.enviarConfirmacao(
      pedido.clienteEmail,
      pedidoFinal
    );

    return pedidoFinal;
  }
}

module.exports = SistemaDeVendas;