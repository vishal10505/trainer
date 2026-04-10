'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  useEffect(() => {
    gsap.to('.projects-track', {
      xPercent: -200,
      scrollTrigger: {
        trigger: '.projects',
        pin: true,
        scrub: 1,
        end: '+=2000'
      }
    })
  }, [])

  return (
    <section className="projects h-screen overflow-hidden">
      <div className="projects-track flex w-[300%]">
        <div className="w-screen h-screen bg-gray-200" />
        <div className="w-screen h-screen bg-gray-300" />
        <div className="w-screen h-screen bg-gray-400" />
      </div>
    </section>
  )
}
