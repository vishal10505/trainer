'use client'
import { useEffect } from 'react'
import gsap from 'gsap'

export default function HeroSection() {
  useEffect(() => {
    gsap.from('.hero-text', {
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2
    })
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-6">
      <div>
        <h1 className="hero-text text-5xl font-serif mb-6">
          Designing calm, clear, meaningful spaces
        </h1>
        <p className="hero-text mb-8 text-lg">
          Not just houses. Homes that quietly support everyday life.
        </p>
        <div className="hero-text flex gap-4 justify-center">
          <button className="border px-6 py-3">Explore Work</button>
          <button className="bg-[#D4AF37] text-white px-6 py-3">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  )
}
