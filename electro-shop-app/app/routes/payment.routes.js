/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: "object"
 *       properties:
 *         id:
 *           type: "integer"
 *           description: "Идентификатор"
 *           example: 1
 *         amount:
 *           type: "number"
 *           description: "Сумма (больше 0)"
 *           minimum: 0.01
 *           example: 35960
 *         method:
 *           type: "string"
 *           description: "Способ оплаты"
 *           enum:
 *             - "карта"
 *             - "СБП"
 *             - "при получении"
 *           example: "карта"
 *         paidAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата и время оплаты"
 *           example: "2026-11-02T10:05:00Z"
 *         result:
 *           type: "string"
 *           description: "Результат"
 *           enum:
 *             - "успешно"
 *             - "отказ"
 *           example: "успешно"
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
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
 *     PaymentInput:
 *       type: "object"
 *       required:
 *         - "amount"
 *         - "method"
 *         - "paidAt"
 *         - "result"
 *         - "orderId"
 *       properties:
 *         amount:
 *           type: "number"
 *           description: "Сумма (больше 0)"
 *           minimum: 0.01
 *           example: 35960
 *         method:
 *           type: "string"
 *           description: "Способ оплаты"
 *           enum:
 *             - "карта"
 *             - "СБП"
 *             - "при получении"
 *           example: "карта"
 *         paidAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата и время оплаты"
 *           example: "2026-11-02T10:05:00Z"
 *         result:
 *           type: "string"
 *           description: "Результат"
 *           enum:
 *             - "успешно"
 *             - "отказ"
 *           example: "успешно"
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
 *           example: 1
 *     PaymentUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         amount:
 *           type: "number"
 *           description: "Сумма (больше 0)"
 *           minimum: 0.01
 *           example: 35960
 *         method:
 *           type: "string"
 *           description: "Способ оплаты"
 *           enum:
 *             - "карта"
 *             - "СБП"
 *             - "при получении"
 *           example: "карта"
 *         paidAt:
 *           type: "string"
 *           format: "date-time"
 *           description: "Дата и время оплаты"
 *           example: "2026-11-02T10:05:00Z"
 *         result:
 *           type: "string"
 *           description: "Результат"
 *           enum:
 *             - "успешно"
 *             - "отказ"
 *           example: "успешно"
 *         orderId:
 *           type: "integer"
 *           description: "Идентификатор заказа"
 *           example: 1
 */

module.exports = (app) => {
  const payments = require("../controllers/payment.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/payments":
   *   post:
   *     tags:
   *       - "Оплаты"
   *     summary: "Создать оплату"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/PaymentInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Payment"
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
  router.post("/", payments.create);

  /**
   * @swagger
   * "/api/payments":
   *   get:
   *     tags:
   *       - "Оплаты"
   *     summary: "Получить все записи (оплаты)"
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
   *                 "$ref": "#/components/schemas/Payment"
   */
  // Получить все записи
  router.get("/", payments.findAll);

  /**
   * @swagger
   * "/api/payments/{id}":
   *   get:
   *     tags:
   *       - "Оплаты"
   *     summary: "Получить оплату по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор оплаты"
   *     responses:
   *       200:
   *         description: "Запись"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Payment"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:id", payments.findOne);

  /**
   * @swagger
   * "/api/payments/{id}":
   *   put:
   *     tags:
   *       - "Оплаты"
   *     summary: "Изменить оплату"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор оплаты"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/PaymentUpdate"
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
  router.put("/:id", payments.update);

  /**
   * @swagger
   * "/api/payments/{id}":
   *   delete:
   *     tags:
   *       - "Оплаты"
   *     summary: "Удалить оплату"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор оплаты"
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
  router.delete("/:id", payments.delete);

  /**
   * @swagger
   * "/api/payments":
   *   delete:
   *     tags:
   *       - "Оплаты"
   *     summary: "Удалить все записи (оплаты)"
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
  router.delete("/", payments.deleteAll);

  app.use("/api/payments", router);
};
