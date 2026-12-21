import { describe, expect, it } from 'vitest'
import { formatRupees, percentDifference } from './prices'
import { SAMPLE_LISTINGS, SAMPLE_MANDI_PRICES } from './sample'

describe('percentDifference', () => {
  it('is positive above the reference and negative below it', () => {
    expect(percentDifference(24, 18.5)).toBe(30)
    expect(percentDifference(24, 32)).toBe(-25)
  })
})

describe('formatRupees', () => {
  it.each([
    [1850, '1,850'],
    [150000, '1,50,000'],
    [18.5, '18.50'],
  ])('formats %s as %s', (amount, text) => {
    expect(formatRupees(amount)).toBe(text)
  })
})

describe('sample listings', () => {
  it.each(SAMPLE_LISTINGS)('$crop helps both sides and matches the ticker', (listing) => {
    const ticker = SAMPLE_MANDI_PRICES.find(({ crop }) => crop === listing.crop)

    expect(listing.mandiPrice * 100).toBe(ticker?.pricePerQuintal)
    expect(listing.ourPrice).toBeGreaterThan(listing.mandiPrice)
    expect(listing.ourPrice).toBeLessThan(listing.shopPrice)
  })
})
