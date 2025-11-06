import { HeroSection } from "@/components/hero-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { DifferentialsSection } from "@/components/differentials-section"
import { CtaSection } from "@/components/cta-section"

export default function Home() {
  return (
    <div>
      <HeroSection />
      <PortfolioSection />
      <DifferentialsSection />
      <CtaSection />
    </div>
  )
}
