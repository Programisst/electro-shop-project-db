module.exports = (db) => {
  // E1 - E1 (R1): категория включает подкатегории
  db.categories.hasMany(db.categories, {
    as: "subcategories",
    foreignKey: "parentCategoryId",
    onDelete: "RESTRICT"
  });
  db.categories.belongsTo(db.categories, {
    as: "parent",
    foreignKey: "parentCategoryId"
  });

  // E1 - E2 (R2): категория включает товары
  db.categories.hasMany(db.products, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.products.belongsTo(db.categories, {
    foreignKey: { name: "categoryId", allowNull: false }
  });

  // E3 - E4 (R3): клиент оформляет заказы
  db.customers.hasMany(db.orders, {
    foreignKey: { name: "customerId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.orders.belongsTo(db.customers, {
    foreignKey: { name: "customerId", allowNull: false }
  });

  // E4 - E5 (R4): заказ состоит из позиций
  db.orders.hasMany(db.orderItems, {
    foreignKey: { name: "orderId", allowNull: false },
    onDelete: "CASCADE"
  });
  db.orderItems.belongsTo(db.orders, {
    foreignKey: { name: "orderId", allowNull: false }
  });

  // E2 - E5 (R5): товар указан в позициях заказов
  db.products.hasMany(db.orderItems, {
    foreignKey: { name: "productId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.orderItems.belongsTo(db.products, {
    foreignKey: { name: "productId", allowNull: false }
  });

  // E4 - E6 (R6): заказ оплачивается
  db.orders.hasMany(db.payments, {
    foreignKey: { name: "orderId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.payments.belongsTo(db.orders, {
    foreignKey: { name: "orderId", allowNull: false }
  });
};
