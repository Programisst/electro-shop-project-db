const db = require("../models");
const Product = db.products;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");
const QueryTypes = db.Sequelize.QueryTypes;

// Создать и сохранить товар
exports.create = (req, res) => {
  // Проверить запрос
  if (!req.body.name || !req.body.sku || !req.body.manufacturer || !req.body.price || !req.body.categoryId) {
    res.status(400).send({ message: "Не заполнены обязательные поля: name, sku, manufacturer, price, categoryId" });
    return;
  }

  // Создать объект из полей запроса
  const product = {
    name: req.body.name,
    sku: req.body.sku,
    manufacturer: req.body.manufacturer,
    price: req.body.price,
    stockQty: req.body.stockQty,
    description: req.body.description,
    categoryId: req.body.categoryId
  };

  // Сохранить в базе данных
  Product.create(product)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};

// Получить все записи (необязательный фильтр ?name=...)
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Product.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  Product.findOne({ where: { id: req.params.id } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  Product.update(req.body, { where: { id: req.params.id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  Product.destroy({ where: { id: req.params.id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Product.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};

// Получить название категории товара с заданным идентификатором
exports.getCategoryName = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор товара должен быть целым числом." });
    return;
  }

  // Подстановка значения в строку запроса через ${}
  db.sequelize
    .query(
      `SELECT c.name FROM categories c LEFT JOIN products p ON c.id = p.category_id WHERE p.id = ${id}`,
      { type: QueryTypes.SELECT }
    )
    .then((result) => {
      // query возвращает массив объектов, нужен первый элемент
      if (result.length > 0) res.send(result[0]);
      else res.status(404).send({ message: `Товар (id=${id}) не найден.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};

// Получить всю запись категории товара с заданным идентификатором
exports.getCategory = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор товара должен быть целым числом." });
    return;
  }

  // Параметр замещения :id; результат – объект модели Category
  db.sequelize
    .query(
      "SELECT c.* FROM categories c LEFT JOIN products p ON c.id = p.category_id WHERE p.id = :id",
      {
        replacements: { id: id },
        type: QueryTypes.SELECT,
        model: db.categories,
        mapToModel: true
      }
    )
    .then((result) => {
      if (result.length > 0) res.send(result[0]);
      else res.status(404).send({ message: `Товар (id=${id}) не найден.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};
