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
};
