const { sequelize, User } = require("../models");

/**
 * Get all "transactions" = users with total spend (sum of orders.total_buy), ordered by spend DESC.
 * @returns {Promise<Array<{ id, country, credit_card_type, credit_card, first_name, last_name, spend }>>}
 */
async function getTransactions() {
  const SQL_GET_TRANSACTIONS = `
  SELECT u.id, u.country, u.credit_card_type, u.credit_card_number AS credit_card,
         u.first_name, u.last_name,
         COALESCE(SUM(o.total_buy), 0) AS spend
  FROM users u
  LEFT JOIN orders o ON u.id = o.id_user
  GROUP BY u.id, u.country, u.credit_card_type, u.credit_card_number, u.first_name, u.last_name
  ORDER BY spend DESC, u.id
`;

  const [rows] = await sequelize.query(SQL_GET_TRANSACTIONS);
  return rows.map((r) => ({
    id: r.id,
    country: r.country,
    credit_card_type: r.credit_card_type,
    credit_card: r.credit_card,
    first_name: r.first_name,
    last_name: r.last_name,
    spend: Number(r.spend)
  }));
}

/**
 * Get total spend per country, ordered by total_spend DESC (query ORDER BY).
 * @returns {Promise<Array<{ country, total_spend }>>}
 */
async function getTopSpendPerCountry() {

  const SQL_GET_TOP_SPEND_PER_COUNTRY = `
  SELECT u.country,
         COALESCE(SUM(o.total_buy), 0) AS total_spend
  FROM users u
  LEFT JOIN orders o ON u.id = o.id_user
  GROUP BY u.country
  ORDER BY total_spend DESC
`;

  const [rows] = await sequelize.query(SQL_GET_TOP_SPEND_PER_COUNTRY);
  return rows.map((r) => ({
    country: r.country,
    total_spend: Number(r.total_spend)
  }));
}

/**
 * Get transactions for one country, ordered by spend DESC.
 * @param {string} country
 * @returns {Promise<Array<{ id, country, credit_card_type, credit_card, first_name, last_name, spend }>>}
 */
async function getTransactionsByCountry(country) {

  const SQL_GET_TRANSACTIONS_BY_COUNTRY = `
  SELECT u.id, u.country, u.credit_card_type, u.credit_card_number AS credit_card,
         u.first_name, u.last_name,
         COALESCE(SUM(o.total_buy), 0) AS spend
  FROM users u
  LEFT JOIN orders o ON u.id = o.id_user
  WHERE u.country = :country
  GROUP BY u.id, u.country, u.credit_card_type, u.credit_card_number, u.first_name, u.last_name
  ORDER BY spend DESC, u.id
`;

  const [rows] = await sequelize.query(SQL_GET_TRANSACTIONS_BY_COUNTRY, {
    replacements: { country }
  });
  return rows.map((r) => ({
    id: r.id,
    country: r.country,
    credit_card_type: r.credit_card_type,
    credit_card: r.credit_card,
    first_name: r.first_name,
    last_name: r.last_name,
    spend: Number(r.spend)
  }));
}

/**
 * Get one user by id.
 * @param {number} id - user id
 * @returns {Promise<{ id, country, credit_card_type, credit_card, first_name, last_name } | null>}
 */
async function getUserById(id) {
  const user = await User.findByPk(id, {
    attributes: ["id", "country", "credit_card_type", "credit_card_number", "first_name", "last_name"]
  });
  if (!user) return null;
  return {
    id: user.id,
    country: user.country,
    credit_card_type: user.credit_card_type,
    credit_card: user.credit_card_number,
    first_name: user.first_name,
    last_name: user.last_name
  };
}

/**
 * Insert new user. Returns new user row with spend: 0.
 * @param {{ country, credit_card_type, credit_card, first_name, last_name }} data
 */
async function insertUser({ country, credit_card_type, credit_card, first_name, last_name }) {
  const maxRow = await User.max("id");
  const newId = (maxRow ?? 0) + 1;

  await User.create({
    id: newId,
    country,
    credit_card_type,
    credit_card_number: credit_card,
    first_name,
    last_name
  });

  return {
    id: newId,
    country,
    credit_card_type,
    credit_card,
    first_name,
    last_name,
    spend: 0
  };
}

module.exports = {
  getTransactions,
  getTopSpendPerCountry,
  getTransactionsByCountry,
  getUserById,
  insertUser
};
