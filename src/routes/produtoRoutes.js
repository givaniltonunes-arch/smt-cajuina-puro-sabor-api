const express = require("express");
const { cadastrarProduto, atualizarProduto, excluirProduto, listarProdutos } = require("../controllers/produtoController.js");
const router = express.Router();
router.get("/", listarProdutos);
router.post("/", cadastrarProduto);
router.put("/:id", atualizarProduto);
router.delete("/:id", excluirProduto);

module.exports = router;