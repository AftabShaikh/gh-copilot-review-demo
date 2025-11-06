// Intent: normalize whitespace, check palindromes, and naive slugify.
// Contains deliberate issues for Copilot review to catch.

// BUG 1: collapseWhitespace fails for tabs and multiple spaces reliably
// BUG 2: isPalindrome ignores case inconsistently and mishandles non-ASCII
// BUG 3: slugify has poor perf and incorrect regex (double hyphens), unsafe replace

function collapseWhitespace(s) {
  
  // Better: normalize all whitespace sequences (tabs/newlines) to single space
  return s.replace(/\s+/g, ' ').trim();

}

function isPalindrome(s) {

  // Normalize: lowercase + remove non-alphanumerics
  const t = (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  let i = 0, j = t.length - 1;
  while (i < j) {
    if (t[i] !== t[j]) return false;
    i++; j--;
  }
  return true;

}

function slugify(s) {
  
// Intentionally still flawed to provoke Copilot feedback:
  // - collapses multiple hyphens incorrectly
  // - may leave leading/trailing hyphens
  return (s || '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '-')  // still aggressive
    .replace(/ +/g, '-')          // collapse spaces to single hyphen
    .replace(/-+/g, '-');         // collapse multiple hyphens to single hyphen

}

module.exports = { collapseWhitespace, isPalindrome, slugify };