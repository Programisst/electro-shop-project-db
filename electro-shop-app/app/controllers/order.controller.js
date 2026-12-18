const db = require("../models");
const Order = db.orders;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");
const QueryTypes = db.Sequelize.QueryTypes;

// Создать и сохранить заказ
exports.create = (req, res) => {
  // Проверить запрос
  if (!req.body.orderDate || !req.body.paymentDue || !req.body.customerId) {
    res.status(400).send({ message: "Не заполнены обязательные поля: orderDate, paymentDue, customerId" });
    return;
  }

  // Создать объект из полей запроса
  const order = {
    orderDate: req.body.orderDate,
    status: req.body.status,
    paymentDue: req.body.paymentDue,
    receivedAt: req.body.receivedAt,
    customerId: req.body.customerId
  };

  // Сохранить в базе данных
  Order.create(order)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};

// Получить все записи (необязательный фильтр ?status=...)
exports.findAll = (req, res) => {
  const status = req.query.status;
  const condition = status ? { status: status } : null;

  Order.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  Order.findOne({ where: { id: req.params.id } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  Order.update(req.body, { where: { id: req.params.id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  Order.destroy({ where: { id: req.params.id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Order.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};

// Получить сумму заказа и количество позиций
exports.getTotal = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор заказа должен быть целым числом." });
    return;
  }

  db.sequelize
    .query(
      `SELECT o.id AS order_id,
              COALESCE(SUM(oi.quantity * oi.unit_price), 0)::float AS total,
              COUNT(oi.product_id)::int AS positions
       FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.id = :id
       GROUP BY o.id`,
      { replacements: { id: id }, type: QueryTypes.SELECT }
    )
    .then((result) => {
      if (result.length === 0) {
        res.status(404).send({ message: `Заказ (id=${id}) не найден.` });
        return;
      }
      res.send({ orderId: result[0].order_id, total: result[0].total, positions: result[0].positions });
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};

// Получить позиции заказа с названиями товаров и суммой по позиции
exports.getItems = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор заказа должен быть целым числом." });
    return;
  }

  Order.findByPk(id)
    .then((order) => {
      if (!order) {
        res.status(404).send({ message: `Заказ (id=${id}) не найден.` });
        return;
      }
      return db.sequelize
        .query(
          `SELECT oi.product_id, p.name AS product_name, oi.quantity, oi.unit_price,
                  (oi.quantity * oi.unit_price)::float AS amount
           FROM order_items oi JOIN products p ON p.id = oi.product_id
           WHERE oi.order_id = :id
           ORDER BY oi.product_id`,
          { replacements: { id: id }, type: QueryTypes.SELECT }
        )
        .then((rows) =>
          res.send(
            rows.map((r) => ({
              productId: r.product_id,
              productName: r.product_name,
              quantity: r.quantity,
              unitPrice: r.unit_price,
              amount: r.amount
            }))
          )
        );
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};
