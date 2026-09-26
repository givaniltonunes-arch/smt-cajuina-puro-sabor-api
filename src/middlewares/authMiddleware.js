const jwt = require("jsonwebtoken");
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      erro: "Acesso não autorizado. Token não informado."
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      erro: "Acesso não autorizado. Token inválido."
    });
  }
try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
} catch (error) {
    return res.status(401).json({
        erro: "Acesso não autorizado. Token inválido ou expirado."
    });
}
  
  next();
}
module.exports = { authMiddleware };