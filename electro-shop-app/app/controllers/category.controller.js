const db = require("../models");
const Category = db.categories;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");

// Создать и сохранить категорию
exports.create = (req, res) => {
  // Проверить запрос
  if (!req.body.name) {
    res.status(400).send({ message: "Не заполнены обязательные поля: name" });
    return;
  }

  // Создать объект из полей запроса
  const category = {
    name: req.body.name,
    parentCategoryId: req.body.parentCategoryId,
    description: req.body.description
  };

  // Сохранить в базе данных
  Category.create(category)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};
