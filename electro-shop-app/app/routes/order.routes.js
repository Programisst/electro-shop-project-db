module.exports = (app) => {
  const orders = require("../controllers/order.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", orders.create);

  // Получить все записи
  router.get("/", orders.findAll);

  // Получить одну запись по идентификатору
  router.get("/:id", orders.findOne);

  // Изменить запись по идентификатору
  router.put("/:id", orders.update);

  // Удалить запись по идентификатору
  router.delete("/:id", orders.delete);

  // Удалить все записи
  router.delete("/", orders.deleteAll);

  app.use("/api/orders", router);
};
