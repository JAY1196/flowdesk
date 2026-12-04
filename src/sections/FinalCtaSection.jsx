import { Sparkles, Zap } from 'lucide-react'
import Button from '../components/Button'
import Container from '../components/Container'
import Reveal from '../components/Reveal'

export default function FinalCtaSection({ onOpenSignup, onOpenDemo }) {
  return (
    <section className="fd-section">
      <Container>
        <Reveal>
          <div className="pr-[8px] pb-[8px]">
            <div className="relative">
              {/* Black offset sticker frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-[8px] translate-y-[8px] rounded-[38px] border border-static-black bg-static-black"
              />

              {/* Tilted decorative stickers on edges (hidden below 768px) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-[18px] left-[28px] z-20 hidden -rotate-6 items-center gap-[6px] rounded-[16px] border border-static-black bg-toxic-lime px-[14px] py-[6px] text-xs font-bold text-static-black md:flex"
              >
                <Zap className="h-[14px] w-[14px]" strokeWidth={2} />
                <span>Free plan included</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[28px] -bottom-[16px] z-20 hidden rotate-5 items-center gap-[6px] rounded-[16px] border border-static-black bg-voltage-cyan px-[14px] py-[6px] text-xs font-bold text-static-black md:flex"
              >
                <Sparkles className="h-[14px] w-[14px]" strokeWidth={2} />
                <span>Ready in minutes</span>
              </div>

              <div className="relative z-10 flex flex-col items-center rounded-[38px] border border-static-black bg-riot-pink px-[24px] py-[56px] text-center sm:px-[48px] md:py-[72px]">
                <h2 className="fd-heading-lg max-w-2xl uppercase">
                  Ready to Work Smarter?
                </h2>
                <p className="mt-[16px] max-w-xl text-base font-medium text-static-black md:text-lg">
                  Start organizing customers, tasks, and daily follow-ups in one calm workspace.
                </p>

                <div className="mt-[32px] flex flex-wrap items-center justify-center gap-[12px]">
                  <Button variant="primary" size="lg" onClick={() => onOpenSignup?.()}>
                    Get Started
                  </Button>
                  <Button variant="secondary" size="lg" onClick={() => onOpenDemo?.()}>
                    Book a Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
