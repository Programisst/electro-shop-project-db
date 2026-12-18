/**
 * @swagger
 * components:
 *   schemas:
 *     Category:
 *       type: "object"
 *       properties:
 *         id:
 *           type: "integer"
 *           description: "Идентификатор"
 *           example: 1
 *         name:
 *           type: "string"
 *           description: "Название (уникальное)"
 *           maxLength: 50
 *           example: "Смартфоны"
 *         parentCategoryId:
 *           type: "integer"
 *           description: "Идентификатор родительской категории (у корневой не задаётся)"
 *           nullable: true
 *           example: 2
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Смартфоны и мобильные телефоны"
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
 *     CategoryInput:
 *       type: "object"
 *       required:
 *         - "name"
 *       properties:
 *         name:
 *           type: "string"
 *           description: "Название (уникальное)"
 *           maxLength: 50
 *           example: "Смартфоны"
 *         parentCategoryId:
 *           type: "integer"
 *           description: "Идентификатор родительской категории (у корневой не задаётся)"
 *           nullable: true
 *           example: 2
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Смартфоны и мобильные телефоны"
 *     CategoryUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         name:
 *           type: "string"
 *           description: "Название (уникальное)"
 *           maxLength: 50
 *           example: "Смартфоны"
 *         parentCategoryId:
 *           type: "integer"
 *           description: "Идентификатор родительской категории (у корневой не задаётся)"
 *           nullable: true
 *           example: 2
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Смартфоны и мобильные телефоны"
 */

module.exports = (app) => {
  const categories = require("../controllers/category.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/categories":
   *   post:
   *     tags:
   *       - "Категории"
   *     summary: "Создать категорию"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/CategoryInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Category"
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
  router.post("/", categories.create);

  /**
   * @swagger
   * "/api/categories":
   *   get:
   *     tags:
   *       - "Категории"
   *     summary: "Получить все записи (категории)"
   *     parameters:
   *       - in: "query"
   *         name: "name"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Часть названия (без учёта регистра)"
   *     responses:
   *       200:
   *         description: "Список записей"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/Category"
   */
  // Получить все записи
  router.get("/", categories.findAll);

  /**
   * @swagger
   * "/api/categories/{id}/products":
   *   get:
   *     tags:
   *       - "Категории"
   *     summary: "Получить товары категории и всех её подкатегорий"
   *     description: "Рекурсивный запрос по дереву категорий."
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор категории"
   *     responses:
   *       200:
   *         description: "Список товаров"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 "$ref": "#/components/schemas/Product"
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
  // Получить товары категории и её подкатегорий
  router.get("/:id/products", categories.getProducts);

  /**
   * @swagger
   * "/api/categories/{id}":
   *   get:
   *     tags:
   *       - "Категории"
   *     summary: "Получить категорию по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор категории"
   *     responses:
   *       200:
   *         description: "Запись"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Category"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:id", categories.findOne);

  /**
   * @swagger
   * "/api/categories/{id}":
   *   put:
   *     tags:
   *       - "Категории"
   *     summary: "Изменить категорию"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор категории"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/CategoryUpdate"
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
  router.put("/:id", categories.update);

  /**
   * @swagger
   * "/api/categories/{id}":
   *   delete:
   *     tags:
   *       - "Категории"
   *     summary: "Удалить категорию"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор категории"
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
  router.delete("/:id", categories.delete);

  /**
   * @swagger
   * "/api/categories":
   *   delete:
   *     tags:
   *       - "Категории"
   *     summary: "Удалить все записи (категории)"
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
  router.delete("/", categories.deleteAll);

  app.use("/api/categories", router);
};
