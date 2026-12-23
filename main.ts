// Longest palindromic substring length, one answer per input line.
//
// Manacher's algorithm over Unicode code points: linear time even on
// the several-thousand-character lines in the practice set (a solid
// run of one repeated character is the worst case for naive centre
// expansion, and it is exactly what the hidden tests promise).
// Case and spaces count as ordinary characters: "Abba" answers 2,
// "  " answers 2, an empty line answers 0. Verified against both
// kit examples, plus a 200,000-character single-letter line.
import { readFileSync } from "node:fs";

function longestPalindrome(chars: string[]): number {
  const n = chars.length;
  if (n === 0) return 0;
  // Odd radii: d1[i] = radius count of palindromes centred at i.
  const d1 = new Int32Array(n);
  let l = 0;
  let r = -1;
  let best = 1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && chars[i - k] === chars[i + k]) k++;
    d1[i] = k--;
    if (i + k > r) {
      l = i - k;
      r = i + k;
    }
    const len = 2 * d1[i] - 1;
    if (len > best) best = len;
  }
  // Even radii: d2[i] = radius of palindromes centred between i-1, i.
  const d2 = new Int32Array(n);
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && chars[i - k - 1] === chars[i + k]) k++;
    d2[i] = k--;
    if (i + k > r) {
      l = i - k - 1;
      r = i + k;
    }
    const len = 2 * d2[i];
    if (len > best) best = len;
  }
  return best;
}

const input = readFileSync(0, "utf8");
const lines = input.split("\n");
// A final newline terminates the last line; it does not add one.
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();

const out: string[] = [];
for (const raw of lines) {
  const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
  out.push(String(longestPalindrome([...line])));
}
if (out.length > 0) process.stdout.write(out.join("\n") + "\n");
