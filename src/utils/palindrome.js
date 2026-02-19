/**
 * Test Case 2: Cek apakah string palindrome (dibaca dari depan = dari belakang).
 * Contoh: "kodokkodok" → true, "jinggaaku" → false, "123321" → true
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  if (str == null || typeof str !== "string") return false;
  const s = str.trim().toLowerCase();
  if (s.length === 0) return true;
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left += 1;
    right -= 1;
  }
  return true;
}

module.exports = { isPalindrome };
