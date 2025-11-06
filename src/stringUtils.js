// Intent: normalize whitespace, check palindromes, and naive slugify.
// Contains deliberate issues for Copilot review to catch.

// BUG 1: collapseWhitespace fails for tabs and multiple spaces reliably
// BUG 2: isPalindrome ignores case inconsistently and mishandles non-ASCII
// BUG 3: slugify has poor perf and incorrect regex (double hyphens), unsafe replace

function collapseWhitespace(s) {
  // Intended: "a   b\t c" -> "a b c"
  // Flawed: replaces only single spaces and leaves tabs/newlines
  return s.replace(/ +/g, ' '); // BUG: should handle \s+
}

function isPalindrome(s) {
  // Intended: case-insensitive, ignore non-alphanumeric
  // Flawed: only trims, lowercases partially, compares wrong indexes
  const t = s.trim().toLowerCase(); // BUG: doesn't strip non-alphanumerics
  let i = 0, j = t.length - 1;
  while (i < j) {
    if (t[i] !== t[j]) return false;
    i++; j--;
  }
  return true;
}

function slugify(s) {
  // Intended: "Hello, World!" -> "hello-world"
  // Flawed: multiple replace passes and can create leading/trailing hyphens
  return s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '-')   // BUG: replaces commas to '-', then spaces later -> double hyphens
    .replace(/ /g, '-')
    .replace(/--+/g, '--');        // BUG: leaves double hyphens, not collapse to single
}

module.exports = { collapseWhitespace, isPalindrome, slugify };