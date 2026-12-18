/**
 * @swagger
 * components:
 *   schemas:
 *     Order:
 *       type: "object"
 *       properties:
 *         id:
 *           type: "integer"
 *           description: "Идентификатор"
 *           example: 1
 *         orderDate:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата оформления"
 *           example: "2026-11-02T10:00:00Z"
 *         status:
 *           type: "string"
 *           description: "Статус заказа"
 *           enum:
 *             - "новый"
 *             - "оплачен"
 *             - "отправлен"
 *             - "получен"
 *             - "отменён"
 *           default: "новый"
 *           example: "новый"
 *         paymentDue:
 *           type: "string"
 *           format: "date-time"
 *           description: "Срок оплаты (позже даты оформления)"
 *           example: "2026-11-04T10:00:00Z"
 *         receivedAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата получения"
 *           example: null
 *           nullable: true
 *         customerId:
 *           type: "integer"
 *           description: "Идентификатор клиента"
 *           example: 1
 *         createdAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата создания записи"
 *           example: "2026-12-18T12:00:00.000Z"
 *         updatedAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата изменения записи"
 *           example: "2026-12-18T12:00:00.000Z"
 *     OrderInput:
 *       type: "object"
 *       required:
 *         - "orderDate"
 *         - "paymentDue"
 *         - "customerId"
 *       properties:
 *         orderDate:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата оформления"
 *           example: "2026-11-02T10:00:00Z"
 *         status:
 *           type: "string"
 *           description: "Статус заказа"
 *           enum:
 *             - "новый"
 *             - "оплачен"
 *             - "отправлен"
 *             - "получен"
 *             - "отменён"
 *           default: "новый"
 *           example: "новый"
 *         paymentDue:
 *           type: "string"
 *           format: "date-time"
 *           description: "Срок оплаты (позже даты оформления)"
 *           example: "2026-11-04T10:00:00Z"
 *         receivedAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата получения"
 *           example: null
 *           nullable: true
 *         customerId:
 *           type: "integer"
 *           description: "Идентификатор клиента"
 *           example: 1
 *     OrderUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         orderDate:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата оформления"
 *           example: "2026-11-02T10:00:00Z"
 *         status:
 *           type: "string"
 *           description: "Статус заказа"
 *           enum:
 *             - "новый"
 *             - "оплачен"
 *             - "отправлен"
 *             - "получен"
 *             - "отменён"
 *           default: "новый"
 *           example: "новый"
 *         paymentDue:
 *           type: "string"
 *           format: "date-time"
 *           description: "Срок оплаты (позже даты оформления)"
 *           example: "2026-11-04T10:00:00Z"
 *         receivedAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата получения"
 *           example: null
 *           nullable: true
 *         customerId:
 *           type: "integer"
 *           description: "Идентификатор клиента"
 *           example: 1
 */

module.exports = (app) => {
  const orders = require("../controllers/order.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/orders":
   *   post:
   *     tags:
   *       - "Заказы"
   *     summary: "Создать заказ"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/OrderInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Order"
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       409:
   *         description: "Конфликт: нарушена уникальность или связь с другими записями"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Создать новую запись
  router.post("/", orders.create);

  /**
   * @swagger
   * "/api/orders":
   *   get:
   *     tags:
   *       - "Заказы"
   *     summary: "Получить все записи (заказы)"
   *     parameters:
   *       - in: "query"
   *         name: "status"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Статус заказа (точное совпадение)"
   *     responses:
   *       200:
   *         description: "Список записей"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/Order"
   */
  // Получить все записи
  router.get("/", orders.findAll);

  /**
   * @swagger
   * "/api/orders/{id}/total":
   *   get:
   *     tags:
   *       - "Заказы"
   *     summary: "Получить сумму заказа и число позиций"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *     responses:
   *       200:
   *         description: "Сумма заказа"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "object"
   *               properties:
   *                 orderId:
   *                   type: "integer"
   *                   example: 1
   *                 total:
   *                   type: "number"
   *                   example: 35960
   *                 positions:
   *                   type: "integer"
   *                   example: 2
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Сумма заказа
  router.get("/:id/total", orders.getTotal);

  /**
   * @swagger
   * "/api/orders/{id}/items":
   *   get:
   *     tags:
   *       - "Заказы"
   *     summary: "Получить позиции заказа с названиями товаров"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *     responses:
   *       200:
   *         description: "Позиции заказа"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 type: "object"
   *                 properties:
   *                   productId:
   *                     type: "integer"
   *                     example: 1
   *                   productName:
   *                     type: "string"
   *                     example: "Смартфон Samsung Galaxy A55"
   *                   quantity:
   *                     type: "integer"
   *                     example: 1
   *                   unitPrice:
   *                     type: "string"
   *                     example: "32990.00"
   *                   amount:
   *                     type: "number"
   *                     example: 32990
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Позиции заказа
  router.get("/:id/items", orders.getItems);

  /**
   * @swagger
   * "/api/orders/{id}":
   *   get:
   *     tags:
   *       - "Заказы"
   *     summary: "Получить заказ по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *     responses:
   *       200:
   *         description: "Запись"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Order"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:id", orders.findOne);

  /**
   * @swagger
   * "/api/orders/{id}":
   *   put:
   *     tags:
   *       - "Заказы"
   *     summary: "Изменить заказ"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/OrderUpdate"
   *     responses:
   *       200:
   *         description: "Запись изменена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       409:
   *         description: "Конфликт: нарушена уникальность или связь с другими записями"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Изменить запись по идентификатору
  router.put("/:id", orders.update);

  /**
   * @swagger
   * "/api/orders/{id}":
   *   delete:
   *     tags:
   *       - "Заказы"
   *     summary: "Удалить заказ"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *     responses:
   *       200:
   *         description: "Запись удалена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       409:
   *         description: "Конфликт: нарушена уникальность или связь с другими записями"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Удалить запись по идентификатору
  router.delete("/:id", orders.delete);

  /**
   * @swagger
   * "/api/orders":
   *   delete:
   *     tags:
   *       - "Заказы"
   *     summary: "Удалить все записи (заказы)"
   *     description: "Использовать с осторожностью. Записи, на которые есть ссылки (RESTRICT), удалить нельзя."
   *     responses:
   *       200:
   *         description: "Количество удалённых записей"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   *       409:
   *         description: "Конфликт: нарушена уникальность или связь с другими записями"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Удалить все записи
  router.delete("/", orders.deleteAll);

  app.use("/api/orders", router);
};
