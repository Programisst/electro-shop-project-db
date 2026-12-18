const db = require("../models");
const Category = db.categories;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");
const QueryTypes = db.Sequelize.QueryTypes;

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

// Получить все записи (необязательный фильтр ?name=...)
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Category.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  Category.findOne({ where: { id: req.params.id } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  Category.update(req.body, { where: { id: req.params.id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  Category.destroy({ where: { id: req.params.id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Category.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};

// Получить товары категории вместе с товарами всех её подкатегорий
exports.getProducts = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор категории должен быть целым числом." });
    return;
  }

  Category.findByPk(id)
    .then((category) => {
      if (!category) {
        res.status(404).send({ message: `Категория (id=${id}) не найдена.` });
        return;
      }
      // Рекурсивный запрос: дерево подкатегорий и товары из него
      return db.sequelize
        .query(
          `WITH RECURSIVE tree AS (
             SELECT id FROM categories WHERE id = :id
             UNION ALL
             SELECT c.id FROM categories c JOIN tree t ON c.parent_category_id = t.id
           )
           SELECT p.* FROM products p
           WHERE p.category_id IN (SELECT id FROM tree)
           ORDER BY p.id`,
          {
            replacements: { id: id },
            type: QueryTypes.SELECT,
            model: db.products,
            mapToModel: true
          }
        )
        .then((products) => res.send(products));
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};
