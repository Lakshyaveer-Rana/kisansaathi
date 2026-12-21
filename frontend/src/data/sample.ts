import type { LanguageCode } from '../i18n/languages'

// SAMPLE DATA: invented for the design, not real prices or people.
// Every place that shows it must also show a "sample" label.
// Phase 2 replaces the prices with the forecast API, Phase 4 the listings.

export type CropKey = 'onion' | 'tomato' | 'potato' | 'soybean'

export type MandiPrice = {
  crop: CropKey
  emoji: string
  pricePerQuintal: number
  changePercent: number
}

export type ProduceListing = {
  crop: CropKey
  emoji: string
  farmer: Record<LanguageCode, string>
  village: Record<LanguageCode, string>
  distanceKm: number
  /** Prices are in rupees per kg. */
  mandiPrice: number
  ourPrice: number
  shopPrice: number
}

export const SAMPLE_MANDI_PRICES: MandiPrice[] = [
  { crop: 'onion', emoji: '🧅', pricePerQuintal: 1850, changePercent: 3 },
  { crop: 'tomato', emoji: '🍅', pricePerQuintal: 1200, changePercent: -5 },
  { crop: 'potato', emoji: '🥔', pricePerQuintal: 950, changePercent: 1 },
  { crop: 'soybean', emoji: '🌱', pricePerQuintal: 4400, changePercent: 2 },
]

// Mandi prices match the ticker above (1 quintal = 100 kg).
export const SAMPLE_LISTINGS: ProduceListing[] = [
  {
    crop: 'onion',
    emoji: '🧅',
    farmer: { en: 'Ramesh Patil', hi: 'रमेश पाटिल', mr: 'रमेश पाटील' },
    village: { en: 'Lasalgaon', hi: 'लासलगाँव', mr: 'लासलगाव' },
    distanceKm: 18,
    mandiPrice: 18.5,
    ourPrice: 24,
    shopPrice: 32,
  },
  {
    crop: 'tomato',
    emoji: '🍅',
    farmer: { en: 'Sunita Jadhav', hi: 'सुनीता जाधव', mr: 'सुनीता जाधव' },
    village: { en: 'Narayangaon', hi: 'नारायणगाँव', mr: 'नारायणगाव' },
    distanceKm: 12,
    mandiPrice: 12,
    ourPrice: 18,
    shopPrice: 28,
  },
  {
    crop: 'potato',
    emoji: '🥔',
    farmer: { en: 'Ganesh Shinde', hi: 'गणेश शिंदे', mr: 'गणेश शिंदे' },
    village: { en: 'Manchar', hi: 'मंचर', mr: 'मंचर' },
    distanceKm: 25,
    mandiPrice: 9.5,
    ourPrice: 14,
    shopPrice: 22,
  },
]
