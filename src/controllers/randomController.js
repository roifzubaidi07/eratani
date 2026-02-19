const { generateAndSortRandomNumbers } = require("../utils");

const ALGORITHM_INFO = {
  name: "QuickSort",
  description: "Pilih pivot (elemen tengah), partisi array menjadi subarray kiri (lebih kecil dari pivot), sama, dan kanan (lebih besar), lalu urutkan kiri dan kanan secara rekursif. Gabung: sorted(kiri) + sama + sorted(kanan).",
  time_complexity: "O(n log n) rata-rata, O(n²) worst case",
  space_complexity: "O(log n) rekursif"
};

const randomController = {
  // GET query: count, min, max — generate bilangan acak oleh sistem, lalu sort (quicksort)
  getRandomSorted: () => (req, res) => {
    const count = Number(req.query.count) || 10;
    const min = Number(req.query.min) || 0;
    const max = Number(req.query.max) || 100;
    const result = generateAndSortRandomNumbers(count, min, max);
    res.json({
      ...result,
      algorithm: ALGORITHM_INFO
    });
  }
};

module.exports = randomController;
