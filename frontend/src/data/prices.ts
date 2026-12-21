/** How far `price` is above or below `reference`, as a whole percentage of `reference`. */
export function percentDifference(price: number, reference: number): number {
  return Math.round(((price - reference) / reference) * 100)
}

/** Format rupees with Indian digit grouping, showing paise only when there are any. */
export function formatRupees(amount: number): string {
  const fractionDigits = Number.isInteger(amount) ? 0 : 2
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
}
