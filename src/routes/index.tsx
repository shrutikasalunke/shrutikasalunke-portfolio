import { createFileRoute } from '@tanstack/react-router'
import { CustomCursor } from '@/components/CustomCursor'
import { PageLoader } from '@/components/PageLoader'
import { Navbar } from '@/components/Navbar'
import { HeroSection } from '@/components/HeroSection'
import { AboutSection } from '@/components/AboutSection'
import { MarqueeBanner } from '@/components/MarqueeBanner'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ServicesSection } from '@/components/ServicesSection'
import { WhySection } from '@/components/WhySection'
import { ContactSection } from '@/components/ContactSection'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function Portfolio() {
  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      <CustomCursor />
      <PageLoader />
      <Navbar />
      <HeroSection />
      <MarqueeBanner />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <WhySection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
