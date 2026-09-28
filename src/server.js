const express = require('express');
const cors = require('cors');
require('dotenv').config();
const bcrypt = require("bcryptjs");
const prisma = require("./config/prisma.js");
const authRoutes = require("./routes/authRoutes.js");
const produtoRoutes = require("./routes/produtoRoutes.js");
const contatoRoutes = require("./routes/contatoRoutes.js");
prisma.$connect()
  .then(() => console.log('Banco de dados conectado com sucesso!'))
  .catch((erro) => console.error('Erro ao conectar ao banco de dados:', erro));

const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/produtos", produtoRoutes);
app.use("/contatos", contatoRoutes);
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API SMT Cajuína Puro Sabor funcionando!'
  });
});

app.post('/usuarios', async (req, res) => {
  try {
    const { nome, email, senha, tipo } = req.body;
const senhaHash = await bcrypt.hash(senha, 10);
    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        tipo: tipo || 'CLIENTE'
      }
    });

     res.status(201).json(usuario);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({
      mensagem: 'Erro ao cadastrar usuário'
    });
  }
});

app.get('/usuarios', async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany();

    res.json(usuarios);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({
      mensagem: 'Erro ao buscar usuários'
    });
  }
});
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      erro: "Requisição inválida",
      mensagem: "JSON inválido na requisição.",
    });
  }

  next(err);
});
app.use((req, res) => {
  return res.status(404).json({
    erro: "Recurso não encontrado",
    mensagem: "Rota não encontrada.",
  });
});
app.listen(PORT, () => {
  console.log(`API executando na porta ${PORT}`);
});