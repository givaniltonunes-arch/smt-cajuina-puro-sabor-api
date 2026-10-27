const express = require("express");
const { login } = require("../controllers/authController.js");
const { authMiddleware } = require("../middlewares/authMiddleware.js");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Autenticação
 *   description: Login e controle de acesso
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Autenticar usuário
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - senha
 *             properties:
 *               email:
 *                 type: string
 *                 example: usuario@example.com
 *               senha:
 *                 type: string
 *                 example: SenhaTeste123!
 *     responses:
 *       200:
 *         description: Autenticação realizada com sucesso.
 *       400:
 *         description: Dados obrigatórios ausentes.
 *       401:
 *         description: E-mail ou senha inválidos.
 */
router.post("/login", login);

/**
 * @swagger
 * /auth/protegida:
 *   get:
 *     summary: Testar acesso a uma rota protegida
 *     tags: [Autenticação]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Acesso autorizado.
 *       401:
 *         description: Token ausente ou inválido.
 */
router.get("/protegida", authMiddleware, (req, res) => {
  res.json({ mensagem: "Acesso autorizado à rota protegida." });
});

module.exports = router;