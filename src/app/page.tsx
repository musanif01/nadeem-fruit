'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Legacy from '@/components/Legacy'
import About from '@/components/About'
import Stories from '@/components/Stories'
import Sourcing from '@/components/Sourcing'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <Legacy />
      <About />
      <Stories />
      <Sourcing />
      <Contact />
      <Footer />
    </main>
  )
}
