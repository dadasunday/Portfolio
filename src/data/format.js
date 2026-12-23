// Small helpers for writing figures into prose. The data modules hold each figure once
// and use these to print it in whichever form a sentence needs.

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

// 4 → "four". Numbers above ten stay as numerals.
export function spell(n) {
  return WORDS[n] ?? String(n);
}

// "four" → "Four", for the start of a sentence.
export function cap(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// 2103 → "2,103".
export function num(n) {
  return n.toLocaleString("en-US");
}

// ["a", "b", "c"] → "a, b, and c".
export function list(items) {
  if (items.length < 3) return items.join(" and ");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
