module.exports = (sequelize, Sequelize) => {
  // Составной первичный ключ (orderId, productId); столбцы-ключи
  // получают ссылки на заказ и товар в references.model.js
  const OrderItem = sequelize.define("order_item", {
    orderId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    productId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    quantity: {
      type: Sequelize.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    },
    unitPrice: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    }
  });

  return OrderItem;
};
