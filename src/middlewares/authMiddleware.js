const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Acesso não autorizado. Informe um token Bearer válido."
    });
  }

  const token = authHeader.slice(7);
console.log("Token recebido pelo middleware:", JSON.stringify(token));
  try {
    console.log("JWT recebido:", token.length, "caracteres");
console.log("JWT_SECRET disponível:", Boolean(process.env.JWT_SECRET));

req.user = jwt.verify(token, process.env.JWT_SECRET);
console.log("JWT validado para:", req.user.email);
return next();
    } catch (error) {
    console.error("Falha ao validar JWT:", error.name, error.message);
    return res.status(401).json({
      erro: "Token recusado.",
      motivo: error.name
    });
  }
}

module.exports = { authMiddleware };