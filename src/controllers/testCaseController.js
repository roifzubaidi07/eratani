const { filterNotDivisibleBy3, isPalindrome } = require("../utils");

const testCaseController = {
  // Test Case 1: Polycarp - input array di body, hilangkan angka yang habis dibagi 3, kembalikan array sisanya
  getPolycarpFilter: () => (req, res) => {
    const arr = req.body?.numbers;
    if (!Array.isArray(arr)) {
      return res.status(400).json({
        message: "Berikan array 'numbers'",
        example: { numbers: [1, 2, 3, 4, 5, 6, 9] }
      });
    }
    const valid = arr.every((n) => typeof n === "number" && !Number.isNaN(n));
    if (!valid) {
      return res.status(400).json({
        message: "Semua elemen 'numbers' harus berupa bilangan"
      });
    }
    const filtered = filterNotDivisibleBy3(arr);
    res.json({ original: arr, filtered });
  },

  // Test Case 2: cek apakah string palindrome (input str di body)
  checkPalindrome: () => (req, res) => {
    const raw = req.body?.str;
    if (raw === undefined || raw === null) {
      return res.status(400).json({
        message: "Berikan parameter str (string)",
        example: "POST body { \"str\": \"kodokkodok\" }"
      });
    }
    const str = String(raw);
    const result = isPalindrome(str);
    res.json({ str, palindrome: result });
  }
};

module.exports = testCaseController;
