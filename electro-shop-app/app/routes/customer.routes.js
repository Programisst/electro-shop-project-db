module.exports = (app) => {
  const customers = require("../controllers/customer.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", customers.create);

  // Получить все записи
  router.get("/", customers.findAll);

  // Получить заказы клиента
  router.get("/:id/orders", customers.getOrders);

  // Получить одну запись по идентификатору
  router.get("/:id", customers.findOne);

  // Изменить запись по идентификатору
  router.put("/:id", customers.update);

  // Удалить запись по идентификатору
  router.delete("/:id", customers.delete);

  // Удалить все записи
  router.delete("/", customers.deleteAll);

  app.use("/api/customers", router);
};
