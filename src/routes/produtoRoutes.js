
const express = require("express");
const {
  cadastrarProduto,
  atualizarProduto,
  excluirProduto,
  listarProdutos,
} = require("../controllers/produtoController.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Produtos
 *   description: Gerenciamento de produtos
 */

/**
 * @swagger
 * /produtos:
 *   get:
 *     summary: Listar produtos
 *     tags: [Produtos]
 *     responses:
 *       200:
 *         description: Lista de produtos retornada com sucesso.
 */
router.get("/", listarProdutos);

/**
 * @swagger
 * /produtos:
 *   post:
 *     summary: Cadastrar produto
 *     tags: [Produtos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - preco
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Cajuína Tradicional
 *               preco:
 *                 type: number
 *                 example: 8.50
 *               estoque:
 *                 type: integer
 *                 example: 100
 *               volumeMl:
 *                 type: integer
 *                 example: 500
 *     responses:
 *       201:
 *         description: Produto cadastrado com sucesso.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Autenticação necessária.
 *       403:
 *         description: Acesso não autorizado.
 */
router.post("/", authMiddleware, cadastrarProduto);

/**
 * @swagger
 * /produtos/{id}:
 *   put:
 *     summary: Atualizar produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador do produto.
 *     responses:
 *       200:
 *         description: Produto atualizado com sucesso.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Autenticação necessária.
 *       404:
 *         description: Produto não encontrado.
 */
router.put("/:id", authMiddleware, atualizarProduto);

/**
 * @swagger
 * /produtos/{id}:
 *   delete:
 *     summary: Excluir produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Identificador do produto.
 *     responses:
 *       200:
 *         description: Produto excluído com sucesso.
 *       401:
 *         description: Autenticação necessária.
 *       404:
 *         description: Produto não encontrado.
 */
router.delete("/:id", authMiddleware, excluirProduto);

module.exports = router;
