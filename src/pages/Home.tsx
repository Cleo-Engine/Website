import { Footer } from '../components/Footer'
import { Nav } from '../components/Nav'
import { Addons } from '../sections/Addons'
import { Gallery } from '../sections/Gallery'
import { Hero } from '../sections/Hero'
import { StartSection } from '../sections/StartSection'
import { StudioTour } from '../sections/StudioTour'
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
        <StudioTour />
        <Addons />
        <Gallery />
        <Technology />
        <StartSection />
      </main>
      <Footer />
    </>
  )
}
