import { CtaBand } from "@/components/landing/CtaBand"
import { FeatureHighlightsSection } from "@/components/landing/FeatureHighlightsSection"
import { HeroSection } from "@/components/landing/HeroSection"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { LandingFooter } from "@/components/landing/LandingFooter"
import { LandingNav } from "@/components/landing/LandingNav"
import { StatsBand } from "@/components/landing/StatsBand"
import { TaskCategoriesSection } from "@/components/landing/TaskCategoriesSection"
import { TestimonialsSection } from "@/components/landing/TestimonialsSection"

export function LandingPage() {
  return (
    <div className="min-h-svh">
      <LandingNav />
      <HeroSection />
      <HowItWorksSection />
      <TaskCategoriesSection />
      <FeatureHighlightsSection />
      <StatsBand />
      <TestimonialsSection />
      <CtaBand />
      <LandingFooter />
    </div>
  )
}
