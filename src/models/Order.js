const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Order = sequelize.define(
  "Order",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: false },
    id_user: { type: DataTypes.INTEGER, allowNull: false },
    total_buy: { type: DataTypes.BIGINT, allowNull: false }
  },
  { tableName: "orders", timestamps: false }
);

module.exports = Order;
