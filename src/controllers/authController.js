const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const prisma = require("../config/prisma.js");
const login = async (req, res) => {
  const { email, senha } = req.body;
   if (!email || !senha) {
    return res.status(400).json({ mensagem: "Email e senha são obrigatórios." });
  }
   try {
const usuario = await prisma.usuario.findUnique({
  where: { email },
});
if (!usuario) {
  return res.status(401).json({ mensagem: "Email ou senha inválidos." });
}
const senhaValida = await bcrypt.compare(senha, usuario.senha);
if (!senhaValida) {
  return res.status(401).json({ mensagem: "Email ou senha inválidos." });
}
const token = jwt.sign(
    { id: usuario.id, email: usuario.email, tipo: usuario.tipo },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);
return res.status(200).json({
  mensagem: "Login realizado com sucesso.",
  token,
  usuario: {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    tipo: usuario.tipo,
  },
});
  } catch (error) {
    console.error(error);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
  }
};
module.exports = { login };