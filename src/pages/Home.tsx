import { Footer } from '../components/Footer'
import { Nav } from '../components/Nav'
import { Examples } from '../sections/Examples'
import { Gallery } from '../sections/Gallery'
import { Hero } from '../sections/Hero'
import { PitchBand } from '../sections/PitchBand'
import { StartSection } from '../sections/StartSection'
import { Suite } from '../sections/Suite'
import { Technology } from '../sections/Technology'

export function Home() {
  return (
    <>
      <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink'>
        Skip to content
      </a>
      <Nav page='home' />
      <main id='main'>
        <Hero />
        <Suite />
        <Gallery />
        <Technology />
        <Examples />
        <StartSection />
        <PitchBand />
      </main>
      <Footer />
    </>
  )
}
