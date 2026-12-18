/**
 * @swagger
 * components:
 *   schemas:
 *     Customer:
 *       type: "object"
 *       properties:
 *         id:
 *           type: "integer"
 *           description: "Идентификатор"
 *           example: 1
 *         fullName:
 *           type: "string"
 *           description: "ФИО"
 *           maxLength: 50
 *           example: "Иванов Иван Иванович"
 *         email:
 *           type: "string"
 *           description: "Электронная почта (уникальная)"
 *           format: "email"
 *           maxLength: 100
 *           example: "ivanov@example.com"
 *         phone:
 *           type: "string"
 *           description: "Телефон"
 *           maxLength: 40
 *           nullable: true
 *           example: "+7 900 111-22-33"
 *         deliveryAddress:
 *           type: "string"
 *           description: "Адрес доставки"
 *           maxLength: 256
 *           nullable: true
 *           example: "г. Москва, ул. Тверская, д. 1"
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
 *     CustomerInput:
 *       type: "object"
 *       required:
 *         - "fullName"
 *         - "email"
 *       properties:
 *         fullName:
 *           type: "string"
 *           description: "ФИО"
 *           maxLength: 50
 *           example: "Иванов Иван Иванович"
 *         email:
 *           type: "string"
 *           description: "Электронная почта (уникальная)"
 *           format: "email"
 *           maxLength: 100
 *           example: "ivanov@example.com"
 *         phone:
 *           type: "string"
 *           description: "Телефон"
 *           maxLength: 40
 *           nullable: true
 *           example: "+7 900 111-22-33"
 *         deliveryAddress:
 *           type: "string"
 *           description: "Адрес доставки"
 *           maxLength: 256
 *           nullable: true
 *           example: "г. Москва, ул. Тверская, д. 1"
 *     CustomerUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         fullName:
 *           type: "string"
 *           description: "ФИО"
 *           maxLength: 50
 *           example: "Иванов Иван Иванович"
 *         email:
 *           type: "string"
 *           description: "Электронная почта (уникальная)"
 *           format: "email"
 *           maxLength: 100
 *           example: "ivanov@example.com"
 *         phone:
 *           type: "string"
 *           description: "Телефон"
 *           maxLength: 40
 *           nullable: true
 *           example: "+7 900 111-22-33"
 *         deliveryAddress:
 *           type: "string"
 *           description: "Адрес доставки"
 *           maxLength: 256
 *           nullable: true
 *           example: "г. Москва, ул. Тверская, д. 1"
 */

module.exports = (app) => {
  const customers = require("../controllers/customer.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/customers":
   *   post:
   *     tags:
   *       - "Клиенты"
   *     summary: "Создать клиента"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/CustomerInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Customer"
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
  router.post("/", customers.create);

  /**
   * @swagger
   * "/api/customers":
   *   get:
   *     tags:
   *       - "Клиенты"
   *     summary: "Получить все записи (клиенты)"
   *     parameters:
   *       - in: "query"
   *         name: "fullName"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Часть ФИО (без учёта регистра)"
   *     responses:
   *       200:
   *         description: "Список записей"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/Customer"
   */
  // Получить все записи
  router.get("/", customers.findAll);

  /**
   * @swagger
   * "/api/customers/{id}/orders":
   *   get:
   *     tags:
   *       - "Клиенты"
   *     summary: "Получить заказы клиента"
   *     description: "Новые заказы – первыми."
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор клиента"
   *     responses:
   *       200:
   *         description: "Список заказов"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/Order"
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
  // Получить заказы клиента
  router.get("/:id/orders", customers.getOrders);

  /**
   * @swagger
   * "/api/customers/{id}":
   *   get:
   *     tags:
   *       - "Клиенты"
   *     summary: "Получить клиента по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор клиента"
   *     responses:
   *       200:
   *         description: "Запись"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Customer"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:id", customers.findOne);

  /**
   * @swagger
   * "/api/customers/{id}":
   *   put:
   *     tags:
   *       - "Клиенты"
   *     summary: "Изменить клиента"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор клиента"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/CustomerUpdate"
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
  router.put("/:id", customers.update);

  /**
   * @swagger
   * "/api/customers/{id}":
   *   delete:
   *     tags:
   *       - "Клиенты"
   *     summary: "Удалить клиента"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор клиента"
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
  router.delete("/:id", customers.delete);

  /**
   * @swagger
   * "/api/customers":
   *   delete:
   *     tags:
   *       - "Клиенты"
   *     summary: "Удалить все записи (клиенты)"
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
  router.delete("/", customers.deleteAll);

  app.use("/api/customers", router);
};
