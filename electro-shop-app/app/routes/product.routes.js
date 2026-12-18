module.exports = (app) => {
  const products = require("../controllers/product.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", products.create);

  // Получить все записи
  router.get("/", products.findAll);

  // Поиск товаров и самые продаваемые товары (до маршрутов с параметром :id)
  router.get("/search", products.search);
  router.get("/popular", products.getPopular);

  // Получить название категории товара
  router.get("/:id/categoryname", products.getCategoryName);

  // Получить всю запись категории товара
  router.get("/:id/category", products.getCategory);

  // Получить одну запись по идентификатору
  router.get("/:id", products.findOne);

  // Изменить запись по идентификатору
  router.put("/:id", products.update);

  // Удалить запись по идентификатору
  router.delete("/:id", products.delete);

  // Удалить все записи
  router.delete("/", products.deleteAll);

  app.use("/api/products", router);
};
