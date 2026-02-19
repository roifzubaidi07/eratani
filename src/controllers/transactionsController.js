const { getTopSpendPerCountry, getTransactionsByCountry, getUserById, insertUser } = require("../repositories/transactionRepository");

const transactionsController = {
  getTopSpend: () => async (req, res) => {
    try {
      const topCountries = await getTopSpendPerCountry();
      const top = topCountries[0];
      if (!top) {
        return res.json({ country_with_highest_spend: null, total_spend: 0, transactions: [] });
      }
      const transactions = await getTransactionsByCountry(top.country);
      const result = transactions.map((tx) => ({
        id: tx.id,
        country: tx.country,
        credit_card_type: tx.credit_card_type,
        credit_card: tx.credit_card,
        first_name: tx.first_name,
        last_name: tx.last_name
      }));
      res.json({
        country_with_highest_spend: top.country,
        total_spend: top.total_spend,
        transactions: result
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err.message });
    }
  },

  getUserById: () => async (req, res) => {
    const id = parseInt(req.query.id, 10);
    if (Number.isNaN(id) || id < 1) {
      return res.status(400).json({
        message: "Query 'id' harus bilangan bulat positif",
        example: "GET /users/by-id?id=1"
      });
    }
    try {
      const user = await getUserById(id);
      if (!user) {
        return res.status(404).json({ message: "User tidak ditemukan", id });
      }
      res.json({
        id: user.id,
        country: user.country,
        credit_card_type: user.credit_card_type,
        credit_card: user.credit_card,
        first_name: user.first_name,
        last_name: user.last_name
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err.message });
    }
  },

  postTransaction: () => async (req, res) => {
    const { country, credit_card_type, credit_card, first_name, last_name } = req.body || {};
    if (!country || !credit_card_type || !credit_card || !first_name || !last_name) {
      return res.status(400).json({
        message: "Body harus berisi country, credit_card_type, credit_card, first_name, last_name"
      });
    }
    try {
      const newTx = await insertUser({
        country,
        credit_card_type,
        credit_card,
        first_name,
        last_name
      });
      res.status(201).json({
        message: "Transaksi berhasil ditambahkan",
        data: newTx
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err.message });
    }
  }
};

module.exports = transactionsController;
