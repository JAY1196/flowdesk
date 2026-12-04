import { useCallback, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import DemoModal from './components/DemoModal'
import LegalModal from './components/LegalModal'
import SignupModal from './components/SignupModal'
import BenefitsSection from './sections/BenefitsSection'
import CoreFeaturesSection from './sections/CoreFeaturesSection'
import FaqSection from './sections/FaqSection'
import FinalCtaSection from './sections/FinalCtaSection'
import Footer from './sections/Footer'
import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import Navbar from './sections/Navbar'
import PricingSection from './sections/PricingSection'
import ProblemSolutionSection from './sections/ProblemSolutionSection'
import TrustStripSection from './sections/TrustStripSection'
import WalkthroughSection from './sections/WalkthroughSection'

export default function App() {
  const [modalState, setModalState] = useState(null)

  const openSignup = useCallback((plan = 'Free') => {
    setModalState({
      type: 'signup',
      plan,
      session: Date.now(),
    })
  }, [])

  const openDemo = useCallback(() => {
    setModalState({
      type: 'demo',
      session: Date.now(),
    })
  }, [])

  const openLegal = useCallback((legalType = 'privacy') => {
    setModalState({
      type: 'legal',
      legalType,
      session: Date.now(),
    })
  }, [])

  const closeModal = useCallback(() => {
    setModalState(null)
  }, [])

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>FlowDesk — Run Your Business. Not Your Busywork.</title>
        <meta
          name="description"
          content="One simple workspace to manage customers, organize tasks and keep your business moving. Portfolio demonstration landing page."
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="FlowDesk — Run Your Business. Not Your Busywork." />
        <meta
          property="og:description"
          content="One simple workspace to manage customers, organize tasks and keep your business moving."
        />
        <meta property="og:url" content="https://jay1196.github.io/flowdesk-landing/" />
        <meta property="og:image" content="https://jay1196.github.io/flowdesk-landing/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://jay1196.github.io/flowdesk-landing/og-image.png" />
      </Helmet>

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="min-h-screen bg-paper-cream text-static-black">
        <Navbar onOpenSignup={() => openSignup('Free')} />

        <main id="main-content">
          <HeroSection
            onOpenSignup={() => openSignup('Free')}
            onOpenDemo={openDemo}
          />
          <TrustStripSection />
          <ProblemSolutionSection />
          <CoreFeaturesSection />
          <WalkthroughSection />
          <HowItWorksSection />
          <BenefitsSection />
          <PricingSection onOpenSignup={openSignup} />
          <FaqSection />
          <FinalCtaSection
            onOpenSignup={() => openSignup('Free')}
            onOpenDemo={openDemo}
          />
        </main>

        <Footer onOpenLegal={openLegal} />
      </div>

      {modalState?.type === 'signup' && (
        <SignupModal
          key={`signup-${modalState.session}`}
          isOpen
          onClose={closeModal}
          initialPlan={modalState.plan}
        />
      )}

      {modalState?.type === 'demo' && (
        <DemoModal
          key={`demo-${modalState.session}`}
          isOpen
          onClose={closeModal}
        />
      )}

      {modalState?.type === 'legal' && (
        <LegalModal
          key={`legal-${modalState.legalType}-${modalState.session}`}
          isOpen
          onClose={closeModal}
          type={modalState.legalType}
        />
      )}
    </>
  )
}
