module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    amount: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 }
    },
    method: {
      type: Sequelize.STRING(20),
      allowNull: false,
      validate: { isIn: [["карта", "СБП", "при получении"]] }
    },
    paidAt: {
      type: Sequelize.DATE,
      allowNull: false
    },
    result: {
      type: Sequelize.STRING(20),
      allowNull: false,
      validate: { isIn: [["успешно", "отказ"]] }
    }
  });

  return Payment;
};
