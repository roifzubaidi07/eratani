const { getTopSpendPerCountry } = require("../repositories/transactionRepository");

const countriesController = {
  getTopSpend: () => async (req, res) => {
    try {
      const result = await getTopSpendPerCountry();
      res.json(result);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err.message });
    }
  }
};

module.exports = countriesController;
