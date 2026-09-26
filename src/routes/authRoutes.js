const express = require("express");
const { login } = require("../controllers/authController.js");
const { authMiddleware } = require("../middlewares/authMiddleware.js");
const router = express.Router();

router.post("/login", login);
router.get("/protegida", authMiddleware, (req, res) => {
    res.json({ mensagem: "Acesso autorizado à rota protegida." });
});
    module.exports = router;