/**
 * Filter array: hilangkan bilangan yang habis dibagi 3, kembalikan yang tidak habis dibagi 3.
 * @param {number[]} numbers
 * @returns {number[]}
 */
function filterNotDivisibleBy3(numbers) {
  return numbers.filter((n) => typeof n === "number" && !Number.isNaN(n) && n % 3 !== 0);
}

module.exports = { filterNotDivisibleBy3 };
