const express = require('express');
const cors = require('cors');
require('dotenv').config();
const bcrypt = require("bcryptjs");
const prisma = require("./config/prisma.js");
const authRoutes = require("./routes/authRoutes.js");
const produtoRoutes = require("./routes/produtoRoutes.js");
const contatoRoutes = require("./routes/contatoRoutes.js");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger.js");
prisma.$connect()
  .then(() => console.log('Banco de dados conectado com sucesso!'))
  .catch((erro) => console.error('Erro ao conectar ao banco de dados:', erro));

const app = express();
app.use(cors());
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/auth", authRoutes);
app.use("/produtos", produtoRoutes);
app.use("/contatos", contatoRoutes);
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API SMT Cajuína Puro Sabor funcionando!'
  });
});
/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cadastrar usuário
 *     tags: [Usuários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *               - senha
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *               senha:
 *                 type: string
 *               tipo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário cadastrado com sucesso.
 *       400:
 *         description: Dados obrigatórios ausentes.
 *       409:
 *         description: E-mail já cadastrado.
 */
app.post('/usuarios', async (req, res, next) => {
  try {
    const { nome, email, senha, tipo } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        mensagem: 'Nome, email e senha são obrigatórios.'
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        tipo: tipo || 'CLIENTE'
      }
    });

    res.status(201).json({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo
    });
   } catch (erro) {
  if (erro.code === "P2002") {
    return res.status(409).json({
      erro: "Conflito",
      mensagem: "Este e-mail já está cadastrado.",
    });
  }

  return next(erro);
}
});
/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Listar usuários
 *     tags: [Usuários]
 *     responses:
 *       200:
 *         description: Lista de usuários retornada com sucesso.
 *       500:
 *         description: Erro interno do servidor.
 */
app.get('/usuarios', async (req, res, next) => {
  try {
    const usuarios = await prisma.usuario.findMany({
  select: {
    id: true,
    nome: true,
    email: true,
    tipo: true
  }
});

    res.json(usuarios);
  } catch (erro) {
   return next(erro);
  }
});
app.use((err, req, res, next) => {
  console.error('Erro na API:', err.message);

  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      erro: 'Requisição inválida',
      mensagem: 'JSON inválido na requisição.'
    });
  }

  const status = Number.isInteger(err.status) &&
    err.status >= 400 && err.status <= 599
    ? err.status
    : 500;

  return res.status(status).json({
    erro: status === 500 ? 'Erro interno do servidor' : 'Erro na requisição',
    mensagem: status === 500
      ? 'Ocorreu um erro interno. Tente novamente mais tarde.'
      : err.message || 'Não foi possível processar a requisição.'
  });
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