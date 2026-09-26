const express = require("express");
const { cadastrarContato } = require("../controllers/contatoController.js");

const router = express.Router();

router.post("/", cadastrarContato);

module.exports = router;