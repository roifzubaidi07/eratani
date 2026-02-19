/**
 * Quicksort: mengurutkan array number ascending (in-place tidak, return array baru).
 * @param {number[]} arr
 * @returns {number[]}
 */
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = [];
  const right = [];
  const equal = [];

  for (let i = 0; i < arr.length; i += 1) {
    const value = arr[i];
    if (value < pivot) left.push(value);
    else if (value > pivot) right.push(value);
    else equal.push(value);
  }

  return [...quickSort(left), ...equal, ...quickSort(right)];
}

module.exports = { quickSort };
