
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Acesso não autorizado. Informe um token Bearer válido."
    });
  }

  const token = authHeader.slice(7);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    console.error("Falha ao validar JWT:", error.name);

    return res.status(401).json({
      erro: "Token recusado.",
      motivo: error.name
    });
  }
}

module.exports = { authMiddleware };
