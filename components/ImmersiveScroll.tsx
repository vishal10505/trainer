'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ImmersiveScroll() {
  useEffect(() => {
    gsap.to('.layer-bg', {
      y: -100,
      scrollTrigger: {
        trigger: '.immersive',
        scrub: true
      }
    })

    gsap.to('.layer-front', {
      y: -200,
      scrollTrigger: {
        trigger: '.immersive',
        scrub: true
      }
    })
  }, [])

  return (
    <section className="immersive h-[300vh] relative">
      <div className="sticky top-0 h-screen">
        <div className="layer-bg absolute inset-0 bg-gray-200" />
        <div className="layer-mid absolute inset-0 bg-gray-300 opacity-70" />
        <div className="layer-front absolute inset-0 bg-gray-400 opacity-50" />
      </div>
    </section>
  )
}
