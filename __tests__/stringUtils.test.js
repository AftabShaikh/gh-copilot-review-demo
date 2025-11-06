const { collapseWhitespace, isPalindrome, slugify } = require('../src/stringUtils');

describe('collapseWhitespace', () => {
  test('collapses mixed whitespace', () => {
    expect(collapseWhitespace('a   b\t  c\n d')).toBe('a b c d'); // Expected failure
  });
});

describe('isPalindrome', () => {
  test('ignores case and non-alphanumerics', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama!')).toBe(true); // Expected failure
  });
  test('handles non-palindromes', () => {
    expect(isPalindrome('hello')).toBe(false);
  });
});

describe('slugify', () => {
  test('basic', () => {
    expect(slugify('Hello, World!')).toBe('hello-world'); // Expected failure: double hyphens
  });
  test('trims and collapses hyphens', () => {
    expect(slugify('  Multiple   spaces  ')).toBe('multiple-spaces');
  });
});