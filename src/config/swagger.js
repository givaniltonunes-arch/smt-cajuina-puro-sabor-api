const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API SMT Cajuína Puro Sabor",
      version: "1.0.0",
      description: "Documentação dos endpoints da API SMT Cajuína Puro Sabor."
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ["./src/server.js", "./src/routes/*.js"]
};

module.exports = swaggerJsdoc(options);