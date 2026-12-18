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

// Поиск товаров по диапазону цены и производителю (все параметры необязательны)
exports.search = (req, res) => {
  const minPrice = req.query.minPrice === undefined ? null : Number(req.query.minPrice);
  const maxPrice = req.query.maxPrice === undefined ? null : Number(req.query.maxPrice);
  const manufacturer = req.query.manufacturer === undefined ? null : req.query.manufacturer;
  if (Number.isNaN(minPrice) || Number.isNaN(maxPrice)) {
    res.status(400).send({ message: "Цена должна быть числом." });
    return;
  }

  db.sequelize
    .query(
      `SELECT * FROM products
       WHERE (:minPrice IS NULL OR price >= :minPrice)
         AND (:maxPrice IS NULL OR price <= :maxPrice)
         AND (:manufacturer IS NULL OR manufacturer ILIKE '%' || :manufacturer || '%')
       ORDER BY id`,
      {
        replacements: { minPrice: minPrice, maxPrice: maxPrice, manufacturer: manufacturer },
        type: QueryTypes.SELECT,
        model: db.products,
        mapToModel: true
      }
    )
    .then((products) => res.send(products))
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};

// Самые продаваемые товары (по количеству в позициях заказов)
exports.getPopular = (req, res) => {
  const limit = req.query.limit === undefined ? 5 : parseInt(req.query.limit, 10);
  if (Number.isNaN(limit) || limit < 1) {
    res.status(400).send({ message: "Параметр limit должен быть положительным целым числом." });
    return;
  }

  db.sequelize
    .query(
      `SELECT p.id, p.name, SUM(oi.quantity)::int AS total_sold
       FROM products p JOIN order_items oi ON oi.product_id = p.id
       GROUP BY p.id, p.name
       ORDER BY total_sold DESC, p.id
       LIMIT :limit`,
      { replacements: { limit: limit }, type: QueryTypes.SELECT }
    )
    .then((rows) =>
      res.send(rows.map((r) => ({ id: r.id, name: r.name, totalSold: r.total_sold })))
    )
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};

// Получить товары постранично (?page=номер страницы с 1&size=размер страницы)
exports.findAllPaged = (req, res) => {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const size = req.query.size === undefined ? 10 : Number(req.query.size);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1 || size > 100) {
    res.status(400).send({ message: "page – целое число от 1, size – целое число от 1 до 100." });
    return;
  }
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Product.findAndCountAll({
    where: condition,
    limit: size,
    offset: (page - 1) * size,
    order: [["id", "ASC"]]
  })
    .then(({ count, rows }) => {
      res.send({
        totalItems: count,
        items: rows,
        totalPages: Math.ceil(count / size),
        currentPage: page
      });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};
