const { Sequelize } = require("sequelize");

const dialectOptions =
  process.env.DB_SSL !== "false"
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {};

const sequelize = new Sequelize(
  process.env.DB_NAME || "eratani",
  String(process.env.DB_USER || "postgres"),
  String(process.env.DB_PASSWORD != null ? process.env.DB_PASSWORD : ""),
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    dialect: "postgres",
    dialectOptions,
    pool: { max: 10, min: 0, idle: 30000 },
    define: { underscored: false, freezeTableName: true }
  }
);

module.exports = { sequelize, Sequelize };
