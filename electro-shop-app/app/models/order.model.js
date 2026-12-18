module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    orderDate: {
      type: Sequelize.DATE,
      allowNull: false
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "новый",
      validate: { isIn: [["новый", "оплачен", "отправлен", "получен", "отменён"]] }
    },
    paymentDue: {
      type: Sequelize.DATE,
      allowNull: false
    },
    receivedAt: {
      type: Sequelize.DATE
    }
  });

  return Order;
};
