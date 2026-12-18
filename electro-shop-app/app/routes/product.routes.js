/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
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
 *           example: "Ноутбук ASUS Vivobook 15"
 *         sku:
 *           type: "string"
 *           description: "Артикул (уникальный)"
 *           maxLength: 40
 *           example: "X1504"
 *         manufacturer:
 *           type: "string"
 *           description: "Производитель"
 *           maxLength: 50
 *           example: "ASUS"
 *         price:
 *           type: "number"
 *           description: "Цена, руб. (не меньше 0)"
 *           minimum: 0
 *           example: 54990
 *         stockQty:
 *           type: "integer"
 *           description: "Остаток на складе (не меньше 0)"
 *           minimum: 0
 *           default: 0
 *           example: 12
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Ноутбук 15,6 дюйма, 8 ГБ ОЗУ, SSD 512 ГБ"
 *         categoryId:
 *           type: "integer"
 *           description: "Идентификатор категории"
 *           example: 3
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
 *     ProductInput:
 *       type: "object"
 *       required:
 *         - "name"
 *         - "sku"
 *         - "manufacturer"
 *         - "price"
 *         - "categoryId"
 *       properties:
 *         name:
 *           type: "string"
 *           description: "Название (уникальное)"
 *           maxLength: 50
 *           example: "Ноутбук ASUS Vivobook 15"
 *         sku:
 *           type: "string"
 *           description: "Артикул (уникальный)"
 *           maxLength: 40
 *           example: "X1504"
 *         manufacturer:
 *           type: "string"
 *           description: "Производитель"
 *           maxLength: 50
 *           example: "ASUS"
 *         price:
 *           type: "number"
 *           description: "Цена, руб. (не меньше 0)"
 *           minimum: 0
 *           example: 54990
 *         stockQty:
 *           type: "integer"
 *           description: "Остаток на складе (не меньше 0)"
 *           minimum: 0
 *           default: 0
 *           example: 12
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Ноутбук 15,6 дюйма, 8 ГБ ОЗУ, SSD 512 ГБ"
 *         categoryId:
 *           type: "integer"
 *           description: "Идентификатор категории"
 *           example: 3
 *     ProductUpdate:
 *       type: "object"
 *       description: "Достаточно передать изменяемые поля"
 *       properties:
 *         name:
 *           type: "string"
 *           description: "Название (уникальное)"
 *           maxLength: 50
 *           example: "Ноутбук ASUS Vivobook 15"
 *         sku:
 *           type: "string"
 *           description: "Артикул (уникальный)"
 *           maxLength: 40
 *           example: "X1504"
 *         manufacturer:
 *           type: "string"
 *           description: "Производитель"
 *           maxLength: 50
 *           example: "ASUS"
 *         price:
 *           type: "number"
 *           description: "Цена, руб. (не меньше 0)"
 *           minimum: 0
 *           example: 54990
 *         stockQty:
 *           type: "integer"
 *           description: "Остаток на складе (не меньше 0)"
 *           minimum: 0
 *           default: 0
 *           example: 12
 *         description:
 *           type: "string"
 *           description: "Описание"
 *           maxLength: 256
 *           nullable: true
 *           example: "Ноутбук 15,6 дюйма, 8 ГБ ОЗУ, SSD 512 ГБ"
 *         categoryId:
 *           type: "integer"
 *           description: "Идентификатор категории"
 *           example: 3
 */

module.exports = (app) => {
  const products = require("../controllers/product.controller.js");

  var router = require("express").Router();

  /**
   * @swagger
   * "/api/products":
   *   post:
   *     tags:
   *       - "Товары"
   *     summary: "Создать товар"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/ProductInput"
   *     responses:
   *       201:
   *         description: "Запись создана"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Product"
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
  router.post("/", products.create);

  /**
   * @swagger
   * "/api/products":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Получить все записи (товары)"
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
   *                 "$ref": "#/components/schemas/Product"
   */
  // Получить все записи
  router.get("/", products.findAll);

  /**
   * @swagger
   * "/api/products/page":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Получить товары постранично"
   *     description: "Постраничная выгрузка списка товаров: page – номер страницы (с 1), size – размер страницы (от 1 до 100)."
   *     parameters:
   *       - in: "query"
   *         name: "page"
   *         required: false
   *         schema:
   *           type: "integer"
   *           minimum: 1
   *           default: 1
   *         description: "Номер страницы"
   *       - in: "query"
   *         name: "size"
   *         required: false
   *         schema:
   *           type: "integer"
   *           minimum: 1
   *           maximum: 100
   *           default: 10
   *         description: "Размер страницы"
   *       - in: "query"
   *         name: "name"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Часть названия (без учёта регистра)"
   *     responses:
   *       200:
   *         description: "Страница товаров"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "object"
   *               properties:
   *                 totalItems:
   *                   type: "integer"
   *                   example: 7
   *                 items:
   *                   type: "array"
   *                   items:
   *                     "$ref": "#/components/schemas/Product"
   *                 totalPages:
   *                   type: "integer"
   *                   example: 3
   *                 currentPage:
   *                   type: "integer"
   *                   example: 1
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить товары постранично
  router.get("/page", products.findAllPaged);

  /**
   * @swagger
   * "/api/products/search":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Поиск товаров по цене и производителю"
   *     description: "Нестандартный запрос (raw query) с необязательными именованными параметрами."
   *     parameters:
   *       - in: "query"
   *         name: "minPrice"
   *         required: false
   *         schema:
   *           type: "number"
   *         description: "Цена не меньше"
   *       - in: "query"
   *         name: "maxPrice"
   *         required: false
   *         schema:
   *           type: "number"
   *         description: "Цена не больше"
   *       - in: "query"
   *         name: "manufacturer"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Часть названия производителя (без учёта регистра)"
   *     responses:
   *       200:
   *         description: "Найденные товары"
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
   */
  // Поиск товаров по цене и производителю
  router.get("/search", products.search);

  /**
   * @swagger
   * "/api/products/popular":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Самые продаваемые товары"
   *     description: "Суммарное количество товара в позициях заказов, по убыванию."
   *     parameters:
   *       - in: "query"
   *         name: "limit"
   *         required: false
   *         schema:
   *           type: "integer"
   *           minimum: 1
   *           default: 5
   *         description: "Сколько товаров вернуть"
   *     responses:
   *       200:
   *         description: "Список товаров"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "array"
   *               items:
   *                 type: "object"
   *                 properties:
   *                   id:
   *                     type: "integer"
   *                     example: 6
   *                   name:
   *                     type: "string"
   *                     example: "Чехол для смартфона Samsung"
   *                   totalSold:
   *                     type: "integer"
   *                     example: 3
   *       400:
   *         description: "Некорректный запрос или данные"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Самые продаваемые товары
  router.get("/popular", products.getPopular);

  /**
   * @swagger
   * "/api/products/{id}/categoryname":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Получить название категории товара"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
   *     responses:
   *       200:
   *         description: "Название категории"
   *         content:
   *           "application/json":
   *             schema:
   *               type: "object"
   *               properties:
   *                 name:
   *                   type: "string"
   *                   example: "Смартфоны"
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
  // Получить название категории товара
  router.get("/:id/categoryname", products.getCategoryName);

  /**
   * @swagger
   * "/api/products/{id}/category":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Получить всю запись категории товара"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
   *     responses:
   *       200:
   *         description: "Категория товара"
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
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить всю запись категории товара
  router.get("/:id/category", products.getCategory);

  /**
   * @swagger
   * "/api/products/{id}":
   *   get:
   *     tags:
   *       - "Товары"
   *     summary: "Получить товар по идентификатору"
   *     parameters:
   *       - in: "path"
   *         name: "id"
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
   *               "$ref": "#/components/schemas/Product"
   *       404:
   *         description: "Запись не найдена"
   *         content:
   *           "application/json":
   *             schema:
   *               "$ref": "#/components/schemas/Message"
   */
  // Получить одну запись по идентификатору
  router.get("/:id", products.findOne);

  /**
   * @swagger
   * "/api/products/{id}":
   *   put:
   *     tags:
   *       - "Товары"
   *     summary: "Изменить товар"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *         description: "Идентификатор товара"
   *     requestBody:
   *       required: true
   *       content:
   *         "application/json":
   *           schema:
   *             "$ref": "#/components/schemas/ProductUpdate"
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
  router.put("/:id", products.update);

  /**
   * @swagger
   * "/api/products/{id}":
   *   delete:
   *     tags:
   *       - "Товары"
   *     summary: "Удалить товар"
   *     parameters:
   *       - in: "path"
   *         name: "id"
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
  router.delete("/:id", products.delete);

  /**
   * @swagger
   * "/api/products":
   *   delete:
   *     tags:
   *       - "Товары"
   *     summary: "Удалить все записи (товары)"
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
  router.delete("/", products.deleteAll);

  app.use("/api/products", router);
};
