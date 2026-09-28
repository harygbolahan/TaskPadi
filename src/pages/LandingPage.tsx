import { LandingNav } from "@/components/landing/LandingNav"
import { HeroSection } from "@/components/landing/HeroSection"
import { WhatWeOfferSection } from "@/components/landing/WhatWeOfferSection"
import { WhatSetsUsApartSection } from "@/components/landing/WhatSetsUsApartSection"
import { HowItWorksSection } from "@/components/landing/HowItWorksSection"
import { HowToEarnVideoSection } from "@/components/landing/HowToEarnVideoSection"
import { StatsBand } from "@/components/landing/StatsBand"
import { TaskCategoriesSection } from "@/components/landing/TaskCategoriesSection"
import { TestimonialsSection } from "@/components/landing/TestimonialsSection"
import { FaqSection } from "@/components/landing/FaqSection"
import { CtaBand } from "@/components/landing/CtaBand"
import { LandingFooter } from "@/components/landing/LandingFooter"

export function LandingPage() {
  return (
    <div className="min-h-svh bg-white text-[#232434] selection:bg-[#3d4ef3] selection:text-white dark:bg-slate-950 dark:text-slate-100">
      <LandingNav />
      <HeroSection />
      <WhatWeOfferSection />
      <WhatSetsUsApartSection />
      <HowItWorksSection />
      <HowToEarnVideoSection />
      <StatsBand />
      <TaskCategoriesSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBand />
      <LandingFooter />
    </div>
  )
}
