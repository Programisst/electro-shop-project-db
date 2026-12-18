module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    phone: {
      type: Sequelize.STRING(40)
    },
    deliveryAddress: {
      type: Sequelize.STRING(256)
    }
  });

  return Customer;
};
