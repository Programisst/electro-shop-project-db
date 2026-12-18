/**
 * @swagger
 * components:
 *   schemas:
 *     OrderItem:
 *       type: "object"
 *       properties:
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
 *           example: 1
 *         productId:
 *           type: "integer"
 *           description: "Идентификатор товара"
 *           example: 1
 *         quantity:
 *           type: "integer"
 *           description: "Количество (не меньше 1)"
 *           minimum: 1
 *           example: 2
 *         unitPrice:
 *           type: "number"
 *           description: "Цена за единицу на момент заказа"
 *           minimum: 0
 *           example: 32990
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
 *     OrderItemInput:
 *       type: "object"
 *       required:
 *         - "orderId"
 *         - "productId"
 *         - "quantity"
 *         - "unitPrice"
 *       properties:
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
 *           example: 1
 *         productId:
 *           type: "integer"
 *           description: "Идентификатор товара"
 *           example: 1
 *         quantity:
 *           type: "integer"
 *           description: "Количество (не меньше 1)"
 *           minimum: 1
 *           example: 2
 *         unitPrice:
 *           type: "number"
 *           description: "Цена за единицу на момент заказа"
 *           minimum: 0
 *           example: 32990
 *     OrderItemUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
 *           example: 1
 *         productId:
 *           type: "integer"
 *           description: "Идентификатор товара"
 *           example: 1
 *         quantity:
 *           type: "integer"
 *           description: "Количество (не меньше 1)"
 *           minimum: 1
 *           example: 2
 *         unitPrice:
 *           type: "number"
 *           description: "Цена за единицу на момент заказа"
 *           minimum: 0
 *           example: 32990
 */

module.exports = (app) => {
  const orderItems = require("../controllers/order-item.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/orderitems":
   *   post:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Создать позицию заказа"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/OrderItemInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/OrderItem"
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
  router.post("/", orderItems.create);

  /**
   * @swagger
   * "/api/orderitems":
   *   get:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Получить все записи (позиции заказов)"
   *     parameters:
   *       - in: "query"
   *         name: "orderId"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Идентификатор заказа"
   *     responses:
   *       200:
   *         description: "Список записей"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/OrderItem"
   */
  // Получить все записи
  router.get("/", orderItems.findAll);

  /**
   * @swagger
   * "/api/orderitems/{orderId}/{productId}":
   *   get:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Получить позицию заказа по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
   *     responses:
   *       200:
   *         description: "Запись"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/OrderItem"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:orderId/:productId", orderItems.findOne);

  /**
   * @swagger
   * "/api/orderitems/{orderId}/{productId}":
   *   put:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Изменить позицию заказа"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/OrderItemUpdate"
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
  router.put("/:orderId/:productId", orderItems.update);

  /**
   * @swagger
   * "/api/orderitems/{orderId}/{productId}":
   *   delete:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Удалить позицию заказа"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор заказа"
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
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
  router.delete("/:orderId/:productId", orderItems.delete);

  /**
   * @swagger
   * "/api/orderitems":
   *   delete:
   *     tags:
   *       - "Позиции заказов"
   *     summary: "Удалить все записи (позиции заказов)"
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
  router.delete("/", orderItems.deleteAll);

  app.use("/api/orderitems", router);
};
