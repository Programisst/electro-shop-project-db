const db = require("../models");
const Customer = db.customers;
const Op = db.Sequelize.Op;
const sendError = require("../utils/error.js");
const QueryTypes = db.Sequelize.QueryTypes;

// Создать и сохранить клиента
exports.create = (req, res) => {
  // Проверить запрос
  if (!req.body.fullName || !req.body.email) {
    res.status(400).send({ message: "Не заполнены обязательные поля: fullName, email" });
    return;
  }

  // Создать объект из полей запроса
  const customer = {
    fullName: req.body.fullName,
    email: req.body.email,
    phone: req.body.phone,
    deliveryAddress: req.body.deliveryAddress
  };

  // Сохранить в базе данных
  Customer.create(customer)
    .then((data) => {
      res.status(201).send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при создании записи."));
};

// Получить все записи (необязательный фильтр ?fullName=...)
exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Customer.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записей."));
};

// Получить одну запись по идентификатору
exports.findOne = (req, res) => {
  Customer.findOne({ where: { id: req.params.id } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при получении записи."));
};

// Изменить запись по идентификатору
exports.update = (req, res) => {
  Customer.update(req.body, { where: { id: req.params.id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Запись изменена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при изменении записи."));
};

// Удалить запись по идентификатору
exports.delete = (req, res) => {
  Customer.destroy({ where: { id: req.params.id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Запись удалена." });
      else res.status(404).send({ message: `Запись (id=${req.params.id}) не найдена.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записи."));
};

// Удалить все записи таблицы (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then((nums) => {
      res.send({ message: `Удалено записей: ${nums}.` });
    })
    .catch((err) => sendError(err, res, "Ошибка при удалении записей."));
};

// Получить заказы клиента (новые – первыми)
exports.getOrders = (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    res.status(400).send({ message: "Идентификатор клиента должен быть целым числом." });
    return;
  }

  Customer.findByPk(id)
    .then((customer) => {
      if (!customer) {
        res.status(404).send({ message: `Клиент (id=${id}) не найден.` });
        return;
      }
      return db.sequelize
        .query("SELECT o.* FROM orders o WHERE o.customer_id = ? ORDER BY o.order_date DESC", {
          replacements: [id],
          type: QueryTypes.SELECT,
          model: db.orders,
          mapToModel: true
        })
        .then((orders) => res.send(orders));
    })
    .catch((err) => sendError(err, res, "Ошибка при выполнении запроса."));
};
