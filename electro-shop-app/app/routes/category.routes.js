module.exports = (app) => {
  const categories = require("../controllers/category.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", categories.create);

  // Получить все записи
  router.get("/", categories.findAll);

  // Получить товары категории и её подкатегорий
  router.get("/:id/products", categories.getProducts);

  // Получить одну запись по идентификатору
  router.get("/:id", categories.findOne);

  // Изменить запись по идентификатору
  router.put("/:id", categories.update);

  // Удалить запись по идентификатору
  router.delete("/:id", categories.delete);

  // Удалить все записи
  router.delete("/", categories.deleteAll);

  app.use("/api/categories", router);
};
