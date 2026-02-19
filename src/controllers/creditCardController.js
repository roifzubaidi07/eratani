const { getTransactions } = require("../repositories/transactionRepository");

const creditCardController = {
  getMostUsed: () => async (req, res) => {
    try {
      const transactions = await getTransactions();
      const counts = {};
      transactions.forEach((tx) => {
        const type = tx.credit_card_type;
        if (!counts[type]) counts[type] = 0;
        counts[type] += 1;
      });
      let maxCount = 0;
      Object.values(counts).forEach((c) => {
        if (c > maxCount) maxCount = c;
      });
      const mostUsedTypes = Object.entries(counts)
        .filter(([, count]) => count === maxCount)
        .map(([credit_card_type, count]) => ({ credit_card_type, count }));
      res.json({ max_count: maxCount, most_used_types: mostUsedTypes });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Database error", error: err.message });
    }
  }
};

module.exports = creditCardController;
