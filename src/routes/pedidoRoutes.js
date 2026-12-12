
const express = require("express");

const {
  criarPedido,
  simularPagamento,
  listarMeusPedidos,
} = require("../controllers/pedidoController.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");

const router = express.Router();

// Listar pedidos do cliente
router.get("/meus-pedidos", authMiddleware, listarMeusPedidos);

// Criar pedido
router.post("/", authMiddleware, criarPedido);

// Simular pagamento e confirmar pedido
router.post("/:id/pagamento", authMiddleware, simularPagamento);

module.exports = router;
