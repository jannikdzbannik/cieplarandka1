import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { HowItWorks } from '@/components/how-it-works'
import { ProfilesSection } from '@/components/profiles-section'
import { StatsSection } from '@/components/stats-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { SafetySection } from '@/components/safety-section'
import { FinalCta } from '@/components/final-cta'

export default function Page() {
  return (
    <main className="relative">
      <SiteHeader />
      <HeroSection />
      <HowItWorks />
      <ProfilesSection />
      <StatsSection />
      <TestimonialsSection />
      <SafetySection />
      <FinalCta />
    </main>
  )
}
