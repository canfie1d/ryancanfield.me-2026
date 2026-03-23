/**
 * Converts a positive integer to its Roman numeral representation.
 * Supports 1–3999 (standard Roman numerals).
 */
export function toRoman(num: number): string {
  if (num < 1 || num > 3999) return String(num)

  const values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1] as const
  const symbols = [
    'M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I',
  ] as const

  let result = ''
  let n = num

  for (let i = 0; i < values.length; i++) {
    while (n >= values[i]) {
      result += symbols[i]
      n -= values[i]
    }
  }

  return result
}
