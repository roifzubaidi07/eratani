const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: false },
    country: { type: DataTypes.STRING(100), allowNull: false },
    credit_card_type: { type: DataTypes.STRING(50), allowNull: false },
    credit_card_number: { type: DataTypes.STRING(30), allowNull: false },
    first_name: { type: DataTypes.STRING(100), allowNull: false },
    last_name: { type: DataTypes.STRING(100), allowNull: false }
  },
  { tableName: "users", timestamps: false }
);

module.exports = User;
