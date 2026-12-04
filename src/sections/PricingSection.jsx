import { Check, Minus } from 'lucide-react'
import { useState } from 'react'
import Button from '../components/Button'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Toggle from '../components/Toggle'
import { COMPARISON_ROWS, PLANS } from '../data/plans'

function CellValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex h-[24px] w-[24px] items-center justify-center rounded-full border border-static-black bg-toxic-lime text-static-black">
        <Check className="h-[14px] w-[14px]" strokeWidth={2.5} aria-label="Included" />
      </span>
    )
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-hairline-smoke">
        <Minus className="h-[16px] w-[16px]" strokeWidth={2} aria-label="Not included" />
      </span>
    )
  }
  return <span className="text-sm font-bold text-static-black">{value}</span>
}

export default function PricingSection({ onOpenSignup }) {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="fd-section">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-[24px] md:flex-row md:items-end">
          <div>
            <h2 className="fd-heading uppercase">Simple pricing.</h2>
            <p className="mt-[12px] text-sm font-medium text-hairline-smoke md:text-base">
              Demo pricing, not a real offering.
            </p>
          </div>

          <div className="flex flex-col items-start gap-[8px] md:items-end">
            <Toggle
              checked={yearly}
              onChange={setYearly}
              leftLabel="Monthly"
              rightLabel="Yearly"
              badge="20% off"
              ariaLabel="Toggle yearly billing"
            />
            {yearly && (
              <span className="text-xs font-bold text-static-black">
                20% discount · billed yearly
              </span>
            )}
          </div>
        </Reveal>

        {/* Three plan cards */}
        <div className="mt-[40px] grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
          {PLANS.map((plan, idx) => {
            const displayPrice = yearly ? plan.yearlyPrice : plan.monthlyPrice
            return (
              <Reveal key={plan.id} delay={idx * 60} className="flex">
                <div
                  className={`relative flex w-full flex-col justify-between rounded-[16px] border border-static-black p-[24px] ${plan.bgClass} ${
                    plan.recommended ? 'md:-my-[8px] md:py-[32px]' : ''
                  }`}
                >
                  {plan.recommended && (
                    <span className="absolute -top-[14px] right-[18px] rotate-3 rounded-[16px] border border-static-black bg-riot-pink px-[12px] py-[4px] text-xs font-bold text-static-black">
                      Recommended
                    </span>
                  )}

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-static-black">
                      {plan.name}
                    </h3>
                    <p className="mt-[6px] text-sm font-medium text-static-black/80">
                      {plan.description}
                    </p>

                    <div key={`${plan.id}-${yearly ? 'y' : 'm'}`} className="fd-tab-fade mt-[24px] flex items-baseline gap-[6px]">
                      <span
                        className="text-[48px] leading-none font-black tracking-tight text-static-black tabular-nums"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {displayPrice}
                      </span>
                      <span className="text-sm font-bold text-static-black/80">
                        {plan.periodLabel}
                      </span>
                    </div>
                    {yearly && plan.id !== 'free' && (
                      <p className="mt-[4px] text-xs font-medium text-static-black/75">
                        billed yearly
                      </p>
                    )}

                    <ul className="mt-[24px] space-y-[12px] border-t border-static-black/15 pt-[20px]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-[10px] text-sm font-medium text-static-black">
                          <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border border-static-black bg-card-white">
                            <Check className="h-[12px] w-[12px]" strokeWidth={2.5} aria-hidden="true" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-[28px]">
                    <Button
                      variant={plan.recommended ? 'secondary' : 'primary'}
                      size="lg"
                      className="w-full"
                      onClick={() => onOpenSignup?.(plan.name)}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Feature comparison table */}
        <Reveal delay={120} className="mt-[48px]">
          <div className="overflow-x-auto rounded-[16px] border border-static-black bg-card-white">
            <table className="w-full min-w-[540px] border-collapse text-left">
              <thead>
                <tr className="border-b border-static-black bg-paper-cream">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 border-r border-static-black bg-paper-cream px-[16px] py-[14px] text-sm font-bold text-static-black"
                  >
                    Feature
                  </th>
                  <th scope="col" className="px-[16px] py-[14px] text-center text-sm font-bold text-static-black">
                    Free
                  </th>
                  <th scope="col" className="px-[16px] py-[14px] text-center text-sm font-bold text-static-black">
                    Starter
                  </th>
                  <th scope="col" className="bg-toxic-lime/60 px-[16px] py-[14px] text-center text-sm font-bold text-static-black">
                    Business
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-static-black/20">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-static-black bg-card-white px-[16px] py-[14px] text-sm font-bold text-static-black"
                    >
                      {row.feature}
                    </th>
                    <td className="px-[16px] py-[14px] text-center">
                      <CellValue value={row.free} />
                    </td>
                    <td className="px-[16px] py-[14px] text-center">
                      <CellValue value={row.starter} />
                    </td>
                    <td className="bg-toxic-lime/25 px-[16px] py-[14px] text-center">
                      <CellValue value={row.business} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
