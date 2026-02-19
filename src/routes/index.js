const router = require("express").Router();
const countriesController = require("../controllers/countriesController");
const creditCardController = require("../controllers/creditCardController");
const transactionsController = require("../controllers/transactionsController");
const randomController = require("../controllers/randomController");
const testCaseController = require("../controllers/testCaseController");
const homeController = require("../controllers/homeController");

// Home
router.get("/", homeController.getHome());

// a) Country mana saja yang spend-nya terbanyak
router.get("/countries/top-spend", countriesController.getTopSpend());

// Get user by id (query: id) — response: id, country, credit_card_type, credit_card, first_name, last_name
router.get("/users/by-id", transactionsController.getUserById());

// b) Jumlah tipe kartu kredit terbanyak
router.get("/credit-card-types/most-used", creditCardController.getMostUsed());

// c) Data transaksi dari negara dengan spend terbanyak
router.get("/transactions/top-spend", transactionsController.getTopSpend());

// d) POST tambah transaksi (user)
router.post("/transactions", transactionsController.postTransaction());

// e) Random sorted - generate oleh sistem (query: count, min, max), sort quicksort
router.get("/random-sorted", randomController.getRandomSorted());

// Test Case 1: Polycarp - input array, hilangkan angka habis dibagi 3, kembalikan array
router.post("/test-case-1/polycarp", testCaseController.getPolycarpFilter());

// Test Case 2: Cek palindrome (input str di body)
router.post("/test-case-2/palindrome", testCaseController.checkPalindrome());

module.exports = router;
