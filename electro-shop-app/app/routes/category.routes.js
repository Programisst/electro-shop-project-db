module.exports = (app) => {
  const categories = require("../controllers/category.controller.js");

  var router = require("express").Router();

  // Создать новую запись
  router.post("/", categories.create);

  app.use("/api/categories", router);
};
