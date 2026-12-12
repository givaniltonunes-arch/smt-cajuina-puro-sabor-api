
const prisma = require("../config/prisma.js");

const FORMAS_PAGAMENTO = [
  "PIX",
  "CARTAO_CREDITO",
  "DINHEIRO",
];

// Criar pedido
const criarPedido = async (req, res, next) => {
  try {
    const { itens, formaPagamento } = req.body;
    const usuarioId = req.user.id;

    if (!Array.isArray(itens) || itens.length === 0) {
      return res.status(400).json({
        mensagem: "Informe os produtos do pedido.",
      });
    }

    if (!FORMAS_PAGAMENTO.includes(formaPagamento)) {
      return res.status(400).json({
        mensagem: "Forma de pagamento inválida.",
      });
    }

    const quantidades = new Map();

    for (const item of itens) {
      const produtoId = Number(item.produtoId);
      const quantidade = Number(item.quantidade);

      if (
        !Number.isInteger(produtoId) ||
        produtoId <= 0 ||
        !Number.isInteger(quantidade) ||
        quantidade <= 0
      ) {
        return res.status(400).json({
          mensagem: "Produto ou quantidade inválidos.",
        });
      }

      quantidades.set(
        produtoId,
        (quantidades.get(produtoId) || 0) + quantidade
      );
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const ids = [...quantidades.keys()];

      const produtos = await tx.produto.findMany({
        where: {
          id: { in: ids },
          ativo: true,
        },
      });

      if (produtos.length !== ids.length) {
        throw new Error("PRODUTO_INVALIDO");
      }

      let totalCentavos = 0;
      const itensPedido = [];

      for (const produto of produtos) {
        const quantidade = quantidades.get(produto.id);

        if (produto.estoque < quantidade) {
          throw new Error("ESTOQUE_INSUFICIENTE");
        }

        const precoCentavos = Math.round(
          Number(produto.preco) * 100
        );

        const subtotalCentavos = precoCentavos * quantidade;

        totalCentavos += subtotalCentavos;

        itensPedido.push({
          produtoId: produto.id,
          nomeProduto: produto.nome,
          precoUnitario: (precoCentavos / 100).toFixed(2),
          quantidade,
          subtotal: (subtotalCentavos / 100).toFixed(2),
        });
      }

      return tx.pedido.create({
        data: {
          usuarioId,
          total: (totalCentavos / 100).toFixed(2),
          formaPagamento,
          itens: {
            create: itensPedido,
          },
        },
        include: {
          itens: true,
        },
      });
    });

    return res.status(201).json({
      mensagem: "Pedido criado. Aguardando pagamento.",
      pedido: resultado,
    });
  } catch (error) {
    if (error.message === "PRODUTO_INVALIDO") {
      return res.status(400).json({
        mensagem: "Um ou mais produtos não foram encontrados ou estão inativos.",
      });
    }

    if (error.message === "ESTOQUE_INSUFICIENTE") {
      return res.status(409).json({
        mensagem: "Estoque insuficiente para um ou mais produtos.",
      });
    }

    return next(error);
  }
};

// Simular pagamento
const simularPagamento = async (req, res, next) => {
  try {
    const pedidoId = Number(req.params.id);
    const usuarioId = req.user.id;

    if (!Number.isInteger(pedidoId) || pedidoId <= 0) {
      return res.status(400).json({
        mensagem: "ID do pedido inválido.",
      });
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const pedido = await tx.pedido.findFirst({
        where: {
          id: pedidoId,
          usuarioId,
        },
        include: {
          itens: true,
        },
      });

      if (!pedido) {
        throw new Error("PEDIDO_NAO_ENCONTRADO");
      }

      if (pedido.statusPagamento !== "PENDENTE") {
        throw new Error("PAGAMENTO_JA_PROCESSADO");
      }

      for (const item of pedido.itens) {
        const atualizacao = await tx.produto.updateMany({
          where: {
            id: item.produtoId,
            ativo: true,
            estoque: { gte: item.quantidade },
          },
          data: {
            estoque: { decrement: item.quantidade },
          },
        });

        if (atualizacao.count !== 1) {
          throw new Error("ESTOQUE_INSUFICIENTE");
        }
      }

      return tx.pedido.update({
        where: { id: pedidoId },
        data: {
          statusPagamento: "APROVADO_SIMULADO",
          statusPedido: "CONFIRMADO",
        },
        include: {
          itens: true,
        },
      });
    });

    return res.status(200).json({
      mensagem: "Pagamento simulado aprovado. Pedido confirmado.",
      pedido: resultado,
      simulacao: true,
    });
  } catch (error) {
    if (error.message === "PEDIDO_NAO_ENCONTRADO") {
      return res.status(404).json({
        mensagem: "Pedido não encontrado.",
      });
    }

    if (error.message === "PAGAMENTO_JA_PROCESSADO") {
      return res.status(409).json({
        mensagem: "Este pagamento já foi processado.",
      });
    }

    if (error.message === "ESTOQUE_INSUFICIENTE") {
      return res.status(409).json({
        mensagem: "Estoque insuficiente. O pedido não foi confirmado.",
      });
    }

    return next(error);
  }
};

// Listar pedidos do cliente
const listarMeusPedidos = async (req, res, next) => {
  try {
    const usuarioId = req.user.id;

    const pedidos = await prisma.pedido.findMany({
      where: { usuarioId },
      include: {
        itens: true,
      },
      orderBy: {
        criadoEm: "desc",
      },
    });

    return res.status(200).json({
      mensagem: "Pedidos consultados com sucesso.",
      pedidos,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  criarPedido,
  simularPagamento,
  listarMeusPedidos,
};
