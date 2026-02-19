const { sequelize } = require("../config/database");
const User = require("./User");
const Order = require("./Order");

module.exports = { sequelize, User, Order };
