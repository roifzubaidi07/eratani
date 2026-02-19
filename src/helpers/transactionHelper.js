/**
 * Aggregate total spend per country (from transactions array).
 * @param {Array<{ country: string, spend: number }>} transactions
 * @returns {Object<string, number>} country -> total_spend
 */
function getTotalSpendPerCountry(transactions) {
  const totals = {};
  transactions.forEach((tx) => {
    const country = tx.country;
    if (!totals[country]) totals[country] = 0;
    totals[country] += tx.spend;
  });
  return totals;
}

module.exports = {
  getTotalSpendPerCountry
};
