module.exports = (app) => {
  const orderItems = require("../controllers/order-item.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", orderItems.create);

  // Получить все записи
  router.get("/", orderItems.findAll);

  // Получить одну запись по идентификатору
  router.get("/:orderId/:productId", orderItems.findOne);

  // Изменить запись по идентификатору
  router.put("/:orderId/:productId", orderItems.update);

  // Удалить запись по идентификатору
  router.delete("/:orderId/:productId", orderItems.delete);

  // Удалить все записи
  router.delete("/", orderItems.deleteAll);

  app.use("/api/orderitems", router);
};
