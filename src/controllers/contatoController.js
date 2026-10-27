const prisma = require("../config/prisma.js");

const cadastrarContato = async (req, res, next) => {
  try {
    const { nome, email, mensagem } = req.body;

    if (!nome || nome.trim() === "") {
      return res.status(400).json({
        erro: "Requisicao invalida",
        mensagem: "O nome e obrigatorio.",
      });
    }

    if (!email || !email.includes("@")) {
      return res.status(400).json({
        erro: "Requisicao invalida",
        mensagem: "Informe um e-mail valido.",
      });
    }

    if (!mensagem || mensagem.trim() === "") {
      return res.status(400).json({
        erro: "Requisicao invalida",
        mensagem: "A mensagem e obrigatoria.",
      });
    }

    const contato = await prisma.contato.create({
      data: {
        nome: nome.trim(),
        email: email.trim(),
        mensagem: mensagem.trim(),
      },
    });

    return res.status(201).json(contato);
  } catch (error) {
    return next(error);
  }
};

module.exports = { cadastrarContato };
