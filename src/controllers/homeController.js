const homeController = {
  getHome: () => (req, res) => {
    res.json({
      message: "Credit Card Analytics API is running",
      routes: [
        "GET /countries/top-spend",
        "GET /credit-card-types/most-used",
        "GET /transactions/top-spend",
        "POST /transactions",
        "GET /random-sorted",
        "GET /test-case-1/polycarp/:k",
        "GET /test-case-2/palindrome?str=...",
        "POST /test-case-2/palindrome (body: { str })"
      ]
    });
  }
};

module.exports = homeController;
