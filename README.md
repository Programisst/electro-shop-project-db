# Интернет-магазин электроники (electro-shop-project-db)

> Учебный проект по дисциплине «Базы данных»: серверная часть (REST API) и база данных интернет-магазина электроники.

![Схема базы данных](docs/db-schema.png)

## Содержание

1. [Название и описание проекта](#название-и-описание-проекта)
2. [Установка](#установка)
3. [Использование](#использование)
4. [Вклад](#вклад)
5. [Документация](#документация)
6. [Лицензия](#лицензия)
7. [Контакты](#контакты)
8. [Благодарности](#благодарности)

## Название и описание проекта

**Electro Shop** – информационная система интернет-магазина электроники. Проект показывает полный путь от проектирования базы данных до готового API: концептуальная модель, таблицы PostgreSQL, модели *Sequelize*, REST API на *Express*, документация *Swagger* и запуск в контейнерах *Docker*.

### Какие задачи решает проект

- хранит **категории товаров** с иерархией «категория – подкатегория» (например, «Компьютеры» → «Ноутбуки»);
- хранит **товары**: название, артикул, производитель, цена, остаток на складе;
- хранит **клиентов**, их **заказы** и **позиции заказов** (какие товары и в каком количестве заказаны);
- хранит **оплаты** заказов (карта, СБП, при получении) и их результат;
- предоставляет **REST API** для всех сущностей (создание, чтение, изменение, удаление) и нестандартные запросы: сумма заказа, самые продаваемые товары, поиск по цене и производителю, постраничная выгрузка товаров.

### Технологии

| Часть | Технология |
|-------|------------|
| Сервер | Node.js 18, Express 5 |
| Работа с БД | Sequelize 6 |
| База данных | PostgreSQL 15 |
| Документация API | Swagger (OpenAPI 3.0): swagger-jsdoc, swagger-ui-express |
| Запуск | Docker, Docker Compose |

### Структура проекта

```
electro-shop-project/
├── docker-compose.yml        # PostgreSQL + приложение
├── .env                      # параметры запуска (учебные значения)
├── docs/db-schema.png        # схема базы данных
├── postman/                  # коллекции запросов Postman
└── electro-shop-app/         # серверное приложение
    ├── Dockerfile
    ├── server.js             # запуск сервера, Swagger
    └── app/
        ├── config/           # параметры подключения к БД
        ├── models/           # модели Sequelize и связи
        ├── controllers/      # обработка запросов (CRUD, нестандартные запросы)
        ├── routes/           # маршруты и описание API для Swagger
        └── utils/            # вспомогательный код
```

### Схема данных

Таблицы и связи (все связи «один ко многим»):

| Связь | Внешний ключ | При удалении |
|-------|--------------|--------------|
| Категория → подкатегории | `categories.parent_category_id` | запретить (RESTRICT) |
| Категория → товары | `products.category_id` | запретить (RESTRICT) |
| Клиент → заказы | `orders.customer_id` | запретить (RESTRICT) |
| Заказ → позиции заказа | `order_items.order_id` | удалить позиции (CASCADE) |
| Товар → позиции заказа | `order_items.product_id` | запретить (RESTRICT) |
| Заказ → оплаты | `payments.order_id` | запретить (RESTRICT) |

## Установка

### Что понадобится

- [Git](https://git-scm.com/);
- [Docker](https://www.docker.com/) с плагином Docker Compose (команда `docker compose`).

Устанавливать Node.js и PostgreSQL отдельно не нужно – они запускаются в контейнерах.

### Шаги

1. Склонируйте репозиторий и перейдите в папку проекта:

   ```bash
   git clone https://github.com/Programisst/electro-shop-project-db.git
   cd electro-shop-project-db
   ```

2. Проверьте параметры запуска в файле `.env` (значения по умолчанию подходят для учебного запуска):

   | Параметр | Значение | Назначение |
   |----------|----------|------------|
   | `POSTGRESDB_LOCAL_PORT` | `5433` | порт базы данных на вашем компьютере |
   | `NODE_LOCAL_PORT` | `6868` | порт приложения на вашем компьютере |
   | `POSTGRESDB_DATABASE` | `electro_shop_db` | имя базы данных |

3. Соберите и запустите проект:

   ```bash
   docker compose up -d --build
   ```

   Приложение дожидается готовности базы данных, затем создаёт таблицы автоматически.

4. Проверьте, что приложение запустилось:

   ```bash
   curl http://localhost:6868/
   ```

   Ответ: `{"message":"Welcome to electro-shop-app application."}`

Остановка проекта: `docker compose down`. Чтобы удалить и данные базы, добавьте ключ `-v`: `docker compose down -v`.

> **Важно.** Файл `.env` содержит учебные значения и добавлен в репозиторий намеренно. Для настоящего проекта храните пароли вне репозитория.

## Использование

### Заполнение тестовыми данными

В папке `postman/` лежат коллекции запросов для Postman. Коллекцию `electro-shop.postman_collection.json` можно импортировать в Postman (**Import**) или выполнить из командной строки:

```bash
npx newman run postman/electro-shop.postman_collection.json
```

Запросы создают 8 категорий, 7 товаров, 3 клиентов, 3 заказа с позициями и оплаты.

### Примеры запросов

Список категорий:

```bash
curl http://localhost:6868/api/categories
```

Товары постранично (страница 1, по 3 товара):

```bash
curl "http://localhost:6868/api/products/page?page=1&size=3"
```

Название категории товара с идентификатором 1:

```bash
curl http://localhost:6868/api/products/1/categoryname
```

Поиск товаров Samsung:

```bash
curl "http://localhost:6868/api/products/search?manufacturer=samsung"
```

Сумма заказа 1:

```bash
curl http://localhost:6868/api/orders/1/total
```

### Основные маршруты API

| Сущность | Маршрут | Методы |
|----------|---------|--------|
| Категории | `/api/categories` | GET, POST, DELETE; `/:id` – GET, PUT, DELETE |
| Товары | `/api/products` | GET, POST, DELETE; `/:id` – GET, PUT, DELETE |
| Клиенты | `/api/customers` | GET, POST, DELETE; `/:id` – GET, PUT, DELETE |
| Заказы | `/api/orders` | GET, POST, DELETE; `/:id` – GET, PUT, DELETE |
| Позиции заказов | `/api/orderitems` | GET, POST, DELETE; `/:orderId/:productId` – GET, PUT, DELETE |
| Оплаты | `/api/payments` | GET, POST, DELETE; `/:id` – GET, PUT, DELETE |

Нестандартные запросы:

| Маршрут | Что возвращает |
|---------|----------------|
| `GET /api/products/page?page=&size=` | товары постранично |
| `GET /api/products/search?minPrice=&maxPrice=&manufacturer=` | поиск товаров |
| `GET /api/products/popular?limit=` | самые продаваемые товары |
| `GET /api/products/:id/categoryname` | название категории товара |
| `GET /api/products/:id/category` | запись категории товара |
| `GET /api/categories/:id/products` | товары категории и всех её подкатегорий |
| `GET /api/customers/:id/orders` | заказы клиента |
| `GET /api/orders/:id/total` | сумма заказа и число позиций |
| `GET /api/orders/:id/items` | позиции заказа с названиями товаров |

Все методы можно вызывать и пробовать прямо в браузере: откройте <http://localhost:6868/api-docs> (Swagger UI), выберите метод, нажмите **Try it out** и **Execute**.

## Вклад

Проект учебный, но предложения по улучшению приветствуются.

1. Сделайте *fork* репозитория.
2. Создайте ветку для изменений: `git checkout -b feature/my-change`.
3. Внесите изменения и добавьте описание новых методов API в файлы `app/routes/*.routes.js` (формат Swagger).
4. Запустите проект и убедитесь, что запросы из коллекций `postman/` выполняются без ошибок.
5. Сделайте коммит и отправьте ветку: `git commit -am "описание изменения"` и `git push origin feature/my-change`.
6. Откройте *Pull Request* с описанием того, что и зачем изменено.

## Документация

- **Swagger UI** – интерактивная документация всех методов API: <http://localhost:6868/api-docs> (после запуска проекта).
- **Спецификация OpenAPI** в формате JSON: <http://localhost:6868/api-docs.json>.
- **Коллекции Postman**: [postman/](postman/) – запросы к API с автоматическими проверками ответов.
- **Схема базы данных**: [docs/db-schema.png](docs/db-schema.png).
- Документация используемых библиотек: [Sequelize](https://sequelize.org/docs/v6/), [Express](https://expressjs.com/), [PostgreSQL](https://www.postgresql.org/docs/15/), [Swagger / OpenAPI](https://swagger.io/specification/).

## Лицензия

Проект распространяется по лицензии **MIT** – см. файл [LICENSE](LICENSE). Код можно свободно использовать, изменять и распространять при условии сохранения уведомления об авторских правах.

## Контакты

Автор: Сейдаметов Саид Тимурович, студент группы И-1-25.

Вопросы и замечания по проекту – через раздел **Issues** репозитория: <https://github.com/Programisst/electro-shop-project-db/issues>.

## Благодарности

- Методические указания по дисциплине «Базы данных» – структура проекта и порядок разработки.
- Разработчикам открытых проектов [Node.js](https://nodejs.org/), [Express](https://expressjs.com/), [Sequelize](https://sequelize.org/), [PostgreSQL](https://www.postgresql.org/), [Swagger UI](https://swagger.io/tools/swagger-ui/) и [Docker](https://www.docker.com/).
- Руководство по оформлению README – документация GitHub по [базовому синтаксису письма и форматирования](https://docs.github.com/ru/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
