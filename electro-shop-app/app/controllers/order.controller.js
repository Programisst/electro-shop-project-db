const db = require("../models");
const Order = db.orders;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");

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
