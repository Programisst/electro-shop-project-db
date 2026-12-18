const db = require("../models");
const OrderItem = db.orderItems;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");

// Создать и сохранить позицию заказа
exports.create = (req, res) => {
  // Проверить запрос
  if (req.body.orderId === undefined || req.body.productId === undefined || req.body.quantity === undefined || req.body.unitPrice === undefined) {
    res.status(400).send({ message: "Не заполнены обязательные поля: orderId, productId, quantity, unitPrice" });
    return;
  }

  // Создать объект из полей запроса
  const orderItem = {
    orderId: req.body.orderId,
    productId: req.body.productId,
    quantity: req.body.quantity,
    unitPrice: req.body.unitPrice
  };

  // Сохранить в базе данных
  OrderItem.create(orderItem)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};

// Получить все записи (необязательный фильтр ?orderId=...)
exports.findAll = (req, res) => {
  const orderId = req.query.orderId;
  const condition = orderId ? { orderId: orderId } : null;

  OrderItem.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  OrderItem.findOne({ where: { orderId: req.params.orderId, productId: req.params.productId } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (orderId=${req.params.orderId}, productId=${req.params.productId}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  OrderItem.update(req.body, { where: { orderId: req.params.orderId, productId: req.params.productId } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (orderId=${req.params.orderId}, productId=${req.params.productId}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  OrderItem.destroy({ where: { orderId: req.params.orderId, productId: req.params.productId } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (orderId=${req.params.orderId}, productId=${req.params.productId}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};
