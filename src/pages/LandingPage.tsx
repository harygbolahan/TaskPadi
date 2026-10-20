import { MotionConfig } from "framer-motion"

import { LandingNav } from "@/components/landing/LandingNav"
import { HeroSection } from "@/components/landing/HeroSection"
import { FeaturesSection } from "@/components/landing/FeaturesSection"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { TaskCategoriesSection } from "@/components/landing/TaskCategoriesSection"
import { TestimonialsSection } from "@/components/landing/TestimonialsSection"
import { FaqSection } from "@/components/landing/FaqSection"
import { CtaBand } from "@/components/landing/CtaBand"
import { LandingFooter } from "@/components/landing/LandingFooter"

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <LandingNav />
        <main>
          <HeroSection />
          <FeaturesSection />
          <HowItWorksSection />
          <TaskCategoriesSection />
          <TestimonialsSection />
          <FaqSection />
          <CtaBand />
        </main>
        <LandingFooter />
      </div>
    </MotionConfig>
  )
}
