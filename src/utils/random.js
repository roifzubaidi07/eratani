const { quickSort } = require("./sort");

/**
 * Generate N random integers dalam range [min, max] lalu urutkan ascending.
 * @param {number} count - Jumlah bilangan
 * @param {number} min - Batas bawah (inclusive)
 * @param {number} max - Batas atas (inclusive)
 * @returns {{ original: number[], sorted: number[] }}
 */
function generateAndSortRandomNumbers(count = 10, min = 0, max = 100) {
  const numbers = [];
  for (let i = 0; i < count; i += 1) {
    numbers.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return {
    original: numbers,
    sorted: quickSort(numbers)
  };
}

module.exports = { generateAndSortRandomNumbers };
