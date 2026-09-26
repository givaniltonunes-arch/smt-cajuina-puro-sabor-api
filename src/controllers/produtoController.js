const prisma = require("../config/prisma.js");

 const cadastrarProduto = async (req, res) => {
  try {
    const { nome, preco, estoque, volumeMl } = req.body;

if (!nome || nome.trim() === "") {
  return res.status(400).json({
    mensagem: "O nome do produto é obrigatório.",
  });
}
if (preco === undefined || !Number.isFinite(Number(preco)) || Number(preco) <= 0) {
  return res.status(400).json({
    mensagem: "O preço deve ser um número válido e maior que zero.",
  });
}
if (estoque !== undefined && (!Number.isInteger(Number(estoque)) || Number(estoque) < 0)) {
  return res.status(400).json({
    mensagem: "O estoque deve ser um número inteiro não negativo.",
  });
}
if (volumeMl !== undefined && (!Number.isInteger(Number(volumeMl)) || Number(volumeMl) <= 0)) {
  return res.status(400).json({
    mensagem: "O volume deve ser um número inteiro maior que zero.",
  });
}
    const produto = await prisma.produto.create({
      data: req.body,
    });

    return res.status(201).json(produto);
  } catch (error) { 
  console.error(error);
  return res.status(400).json({
  erro: "Erro de validação",
  mensagem: "Não foi possível cadastrar o produto.",
});
  }
};
const atualizarProduto = async (req, res) => {
  try {
    const id = Number(req.params.id);
if (!Number.isInteger(id) || id <= 0) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "ID do produto inválido.",
  });
}
const { nome, preco, estoque, volumeMl } = req.body;
if (Object.keys(req.body).length === 0) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "Informe ao menos um dado para atualizar.",
  });
}
if (nome !== undefined && (!nome || nome.trim() === "")) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "O nome do produto não pode ser vazio.",
  });
}

if (
  preco !== undefined &&
  (!Number.isFinite(Number(preco)) || Number(preco) <= 0)
) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "O preço deve ser um número válido e maior que zero.",
  });
}

if (
  estoque !== undefined &&
  (!Number.isInteger(Number(estoque)) || Number(estoque) < 0)
) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "O estoque deve ser um número inteiro não negativo.",
  });
}

if (
  volumeMl !== undefined &&
  (!Number.isInteger(Number(volumeMl)) || Number(volumeMl) <= 0)
) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "O volume deve ser um número inteiro maior que zero.",
  });
}
    const produto = await prisma.produto.update({
      where: { id },
      data: req.body,
    });

    return res.status(200).json(produto);
  } catch (error) {
    return res.status(404).json({
      erro: "Recurso não encontrado",
      mensagem: "Produto não encontrado.",
    });
  }
};
const excluirProduto = async (req, res) => {
  try {
    const id = Number(req.params.id);
if (!Number.isInteger(id) || id <= 0) {
  return res.status(400).json({
    erro: "Requisição inválida",
    mensagem: "ID do produto inválido.",
  });
}
    const produto = await prisma.produto.delete({
      where: { id },
    });

    return res.status(200).json({
      mensagem: "Produto excluído com sucesso.",
      produto,
    });
  } catch (error) {
    return res.status(404).json({
      erro: "Recurso não encontrado",
      mensagem: "Produto não encontrado.",
    });
  }
};

const listarProdutos = async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany();
    return res.status(200).json(produtos);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      erro: "Erro interno",
      mensagem: "Não foi possível listar os produtos.",
    });
  }
};
module.exports = { cadastrarProduto, atualizarProduto, excluirProduto, listarProdutos };