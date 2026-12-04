import { CheckCircle2, Clock } from 'lucide-react'
import { useRef } from 'react'
import Button from '../components/Button'
import Container from '../components/Container'
import FollowTextHeadline from '../components/FollowTextHeadline'
import DashboardMock from '../mockups/DashboardMock'

export default function HeroSection({ onOpenSignup, onOpenDemo }) {
  const heroRef = useRef(null)

  return (
    <section ref={heroRef} id="top" className="pt-28 pb-[64px] md:pt-36 md:pb-[96px]">
      <Container className="flex flex-col items-center text-center">
        {/* To remove the follow-text effect, replace FollowTextHeadline with a plain <h1> */}
        <FollowTextHeadline
          text="Run Your Business. Not Your Busywork."
          containerRef={heroRef}
          className="max-w-4xl font-black uppercase text-static-black"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.75rem, 8.5vw, 6.5rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.033em',
          }}
        />

        <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-hairline-smoke md:text-lg">
          One simple workspace to manage customers, organize tasks and keep your business moving.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" variant="primary" onClick={() => onOpenSignup?.()}>
            Start Free
          </Button>
          <Button size="lg" variant="secondary" onClick={() => onOpenDemo?.()}>
            Book a Demo
          </Button>
        </div>

        <p className="mt-4 text-sm font-medium text-hairline-smoke">
          Free plan available · No credit card needed (demo)
        </p>

        <div className="relative mt-12 w-full">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 -left-2 z-10 hidden -rotate-6 items-center gap-2 rounded-[16px] border border-static-black bg-riot-pink px-4 py-2 text-sm font-bold text-static-black md:flex"
          >
            <Clock className="h-4 w-4" strokeWidth={2} />
            <span>Follow-up due · Riya Nair</span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-4 z-10 hidden rotate-5 items-center gap-2 rounded-[16px] border border-static-black bg-toxic-lime px-4 py-2 text-sm font-bold text-static-black md:flex"
          >
            <CheckCircle2 className="h-4 w-4" strokeWidth={2} />
            <span>3 tasks completed today</span>
          </div>

          <DashboardMock />
        </div>
      </Container>
    </section>
  )
}
