require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Конфигурация Swagger (спецификация OpenAPI 3.0)
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Electro Shop API",
      version: "1.0.0",
      description: "API интернет-магазина электроники: категории, товары, клиенты, заказы, позиции заказов и оплаты"
    },
    servers: [
      {
        url: "http://localhost:6868",
        description: "Локальный сервер (порт 6868 хоста, 8080 в контейнере)"
      }
    ],
    components: {
      schemas: {
        Message: {
          type: "object",
          properties: {
            message: { type: "string", example: "Запись (id=1) не найдена." }
          }
        }
      }
    }
  },
  // файлы с описанием API
  apis: ["./app/routes/*.js"]
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// интерактивная документация и спецификация в формате JSON
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (req, res) => {
  res.json(swaggerSpec);
});

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to electro-shop-app application." });
});

require("./app/routes/category.routes")(app);
require("./app/routes/product.routes")(app);
require("./app/routes/customer.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/order-item.routes")(app);
require("./app/routes/payment.routes")(app);

// set port, listen for requests
const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
