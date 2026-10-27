const express = require("express");
const { cadastrarContato } = require("../controllers/contatoController.js");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Contatos
 *   description: Envio de mensagens de contato
 */

/**
 * @swagger
 * /contatos:
 *   post:
 *     summary: Cadastrar mensagem de contato
 *     tags: [Contatos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *               - mensagem
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Maria Silva
 *               email:
 *                 type: string
 *                 example: maria@example.com
 *               mensagem:
 *                 type: string
 *                 example: Gostaria de informações sobre os produtos.
 *     responses:
 *       201:
 *         description: Mensagem de contato cadastrada.
 *       400:
 *         description: Dados inválidos ou obrigatórios ausentes.
 *       500:
 *         description: Erro interno do servidor.
 */
router.post("/", cadastrarContato);

module.exports = router;