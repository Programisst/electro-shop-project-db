module.exports = (app) => {
  const payments = require("../controllers/payment.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", payments.create);

  // Получить все записи
  router.get("/", payments.findAll);

  // Получить одну запись по идентификатору
  router.get("/:id", payments.findOne);

  // Изменить запись по идентификатору
  router.put("/:id", payments.update);

  // Удалить запись по идентификатору
  router.delete("/:id", payments.delete);

  // Удалить все записи
  router.delete("/", payments.deleteAll);

  app.use("/api/payments", router);
};
