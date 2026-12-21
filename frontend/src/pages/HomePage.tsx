import { FeatureTiles } from '../components/home/FeatureTiles'
import { FreshProduce } from '../components/home/FreshProduce'
import { Hero } from '../components/home/Hero'
import { HowItWorks } from '../components/home/HowItWorks'
import { MandiTicker } from '../components/home/MandiTicker'
import { TrustStrip } from '../components/home/TrustStrip'

export function HomePage() {
  return (
    <>
      <Hero />
      <MandiTicker />
      <FeatureTiles />
      <HowItWorks />
      <FreshProduce />
      <TrustStrip />
    </>
  )
}
