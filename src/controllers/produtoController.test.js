const { listarProdutos } = require("./produtoController.js");

jest.mock("../config/prisma.js", () => ({
  produto: {
    findMany: jest.fn(),
  },
}));

const prisma = require("../config/prisma.js");

describe("listarProdutos", () => {
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();

    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  test("deve retornar lista vazia quando não houver produtos", async () => {
    prisma.produto.findMany.mockResolvedValue([]);

    await listarProdutos(req, res, next);

    expect(prisma.produto.findMany).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([]);
    expect(next).not.toHaveBeenCalled();
  });

  test("deve encaminhar erro quando a consulta falhar", async () => {
    const erro = new Error("Falha de comunicação");
    prisma.produto.findMany.mockRejectedValue(erro);

    await listarProdutos(req, res, next);

    expect(next).toHaveBeenCalledWith(erro);
    expect(res.json).not.toHaveBeenCalled();
  });
});