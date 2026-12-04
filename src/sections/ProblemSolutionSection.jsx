import { ArrowDown, ArrowRight } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'

const PAIRS = [
  {
    problem: 'Customer info scattered across tools',
    solution: 'One customer record, everything in one place.',
    solutionBg: 'bg-riot-pink',
    tiltClass: 'md:-rotate-1',
  },
  {
    problem: 'Tasks and follow-ups getting missed',
    solution: 'Assigned tasks with due dates and reminders.',
    solutionBg: 'bg-voltage-cyan',
    tiltClass: 'md:rotate-1',
  },
  {
    problem: 'No clear overview of daily operations',
    solution: 'One dashboard showing what needs attention today.',
    solutionBg: 'bg-toxic-lime',
    tiltClass: 'md:-rotate-1',
  },
]

export default function ProblemSolutionSection() {
  return (
    <section id="solutions" className="fd-section">
      <Container>
        <Reveal>
          <h2 className="fd-heading max-w-2xl uppercase">
            Less Time Managing. More Time Growing.
          </h2>
        </Reveal>

        <div className="mt-[40px] space-y-6">
          {PAIRS.map((pair, idx) => (
            <Reveal key={pair.problem} delay={idx * 60}>
              <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-11 md:gap-[16px]">
                {/* Problem card (khaki + subtle desktop sticker tilt) */}
                <div
                  className={`rounded-[16px] border border-static-black bg-sticker-khaki p-6 md:col-span-5 ${pair.tiltClass}`}
                >
                  <span className="inline-block rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-xs font-bold text-static-black">
                    Before
                  </span>
                  <p className="mt-3 text-lg font-bold leading-snug text-static-black">
                    {pair.problem}
                  </p>
                </div>

                {/* Bold black arrow */}
                <div className="flex justify-center md:col-span-1" aria-hidden="true">
                  <ArrowDown className="h-6 w-6 text-static-black md:hidden" strokeWidth={2.5} />
                  <ArrowRight className="hidden h-7 w-7 text-static-black md:block" strokeWidth={2.5} />
                </div>

                {/* Solution card (saturated fill) */}
                <div
                  className={`rounded-[16px] border border-static-black p-6 md:col-span-5 ${pair.solutionBg}`}
                >
                  <span className="inline-block rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-xs font-bold text-static-black">
                    With FlowDesk
                  </span>
                  <p className="mt-3 text-lg font-bold leading-snug text-static-black">
                    {pair.solution}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
