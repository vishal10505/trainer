import HeroSection from '@/components/Hero'
import ImmersiveScroll from '@/components/ImmersiveScroll'
import Services from '@/components/Services'
import StoryPreview from '@/components/StoryPreview'
import Philosophy from '@/components/Philosophy'
import Projects from '@/components/Projects'
import Testimonials from '@/components/Testimonials'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ImmersiveScroll />
      <Services />
      <StoryPreview />
      <Philosophy />
      <Projects />
      <Testimonials />
    </main>
  )
}
