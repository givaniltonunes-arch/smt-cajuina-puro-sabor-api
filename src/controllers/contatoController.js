const prisma = require("../config/prisma.js");

const cadastrarContato = async (req, res) => {
  try {
    const { nome, email, mensagem } = req.body;

    if (!nome || nome.trim() === "") {
      return res.status(400).json({
        mensagem: "O nome é obrigatório.",
      });
    }

    if (!email || !email.includes("@")) {
      return res.status(400).json({
        mensagem: "Informe um e-mail válido.",
      });
    }

    if (!mensagem || mensagem.trim() === "") {
      return res.status(400).json({
        mensagem: "A mensagem é obrigatória.",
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
    console.error(error);
    return res.status(500).json({
      erro: "Erro interno",
      mensagem: "Não foi possível enviar a mensagem.",
    });
  }
};

module.exports = { cadastrarContato };