const db = require("../models");
const Payment = db.payments;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");

// Создать и сохранить оплату
exports.create = (req, res) => {
  // Проверить запрос
  if (!req.body.amount || !req.body.method || !req.body.paidAt || !req.body.result || !req.body.orderId) {
    res.status(400).send({ message: "Не заполнены обязательные поля: amount, method, paidAt, result, orderId" });
    return;
  }

  // Создать объект из полей запроса
  const payment = {
    amount: req.body.amount,
    method: req.body.method,
    paidAt: req.body.paidAt,
    result: req.body.result,
    orderId: req.body.orderId
  };

  // Сохранить в базе данных
  Payment.create(payment)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};

// Получить все записи (необязательный фильтр ?orderId=...)
exports.findAll = (req, res) => {
  const orderId = req.query.orderId;
  const condition = orderId ? { orderId: orderId } : null;

  Payment.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  Payment.findOne({ where: { id: req.params.id } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  Payment.update(req.body, { where: { id: req.params.id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  Payment.destroy({ where: { id: req.params.id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Payment.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};
