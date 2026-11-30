import { ArrowLeft, Download } from 'lucide-react'
import { Footer } from '../components/Footer'
import { CleoLogo } from '../components/Logo'
import { Nav } from '../components/Nav'
import { site } from '../content/site'

/** 404.html: Firebase Hosting serves it, with a 404 status, for any path the site does not have. */
export function NotFound() {
  return (
    <>
      <Nav page='other' />
      <main className='relative isolate flex min-h-[calc(100dvh-12rem)] items-center overflow-hidden'>
        <div className='bg-aurora absolute inset-0 -z-10' aria-hidden />
        <div className='bg-grid absolute inset-0 -z-10' aria-hidden />

        <section className='mx-auto max-w-2xl px-5 pt-32 pb-24 text-center sm:px-8'>
          <CleoLogo className='mx-auto w-28' scanOnMount scanEvery={6000} haloBlur='14px' label='' />
          <p className='eyebrow mt-10'>404</p>
          <h1 className='mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl'>
            This page isn’t here
          </h1>
          <p className='mx-auto mt-5 max-w-lg text-lg leading-relaxed text-muted'>
            The link may be old, or the page has moved. Everything Cleo is a click away.
          </p>
          <div className='mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row'>
            <a
              href={site.homePath}
              className='relative inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-primary via-[#4a63e6] to-highlight px-6 font-medium text-white shadow-[0_10px_40px_-10px_rgb(50_106_204/0.9)] transition hover:brightness-110'
            >
              <span className='absolute inset-0 rounded-full ring-1 ring-white/25 ring-inset' aria-hidden />
              <ArrowLeft size={17} aria-hidden /> Back to the home page
            </a>
            <a
              href={site.downloadsPath}
              className='inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 font-medium text-fg backdrop-blur transition hover:border-white/25 hover:bg-white/[0.08]'
            >
              <Download size={17} aria-hidden /> Downloads
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
