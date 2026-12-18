module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define("product", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    sku: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    manufacturer: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    stockQty: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: { min: 0 }
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });

  return Product;
};
