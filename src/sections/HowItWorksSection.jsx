import Container from '../components/Container'
import Reveal from '../components/Reveal'

const STEPS = [
  {
    number: '01',
    title: 'Create your workspace',
    copy: 'Set up your team hub in minutes with zero spreadsheets to configure.',
    bgClass: 'bg-sticker-khaki',
    illustration: (
      <svg viewBox="0 0 180 96" fill="none" className="h-[96px] w-full" aria-hidden="true">
        <rect x="16" y="14" width="148" height="68" rx="12" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
        <rect x="28" y="26" width="44" height="44" rx="8" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
        <path d="M44 40H56V44H48V47H54V51H48V57H44V40Z" fill="#000000" />
        <rect x="84" y="30" width="66" height="10" rx="5" fill="#f2f2f2" stroke="#000000" strokeWidth="1.5" />
        <rect x="84" y="48" width="46" height="10" rx="5" fill="#02bbff" stroke="#000000" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Add your customers and tasks',
    copy: 'Keep every contact, note, and follow-up linked in one clean list.',
    bgClass: 'bg-voltage-cyan',
    illustration: (
      <svg viewBox="0 0 180 96" fill="none" className="h-[96px] w-full" aria-hidden="true">
        <rect x="16" y="12" width="148" height="32" rx="10" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
        <circle cx="34" cy="28" r="8" fill="#fa00ff" stroke="#000000" strokeWidth="1.5" />
        <line x1="50" y1="25" x2="112" y2="25" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
        <line x1="50" y1="32" x2="88" y2="32" stroke="#6e6e6e" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="126" y="21" width="28" height="14" rx="7" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
        <rect x="16" y="52" width="148" height="32" rx="10" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
        <circle cx="34" cy="68" r="8" fill="#e7e3bf" stroke="#000000" strokeWidth="1.5" />
        <line x1="50" y1="65" x2="108" y2="65" stroke="#000000" strokeWidth="2" strokeLinecap="round" />
        <line x1="50" y1="72" x2="94" y2="72" stroke="#6e6e6e" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M132 68L137 73L146 63" stroke="#000000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Track your business from one dashboard',
    copy: 'Spot what is due today and see how your month is pacing at a glance.',
    bgClass: 'bg-riot-pink',
    illustration: (
      <svg viewBox="0 0 180 96" fill="none" className="h-[96px] w-full" aria-hidden="true">
        <rect x="16" y="12" width="148" height="72" rx="12" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
        <rect x="30" y="48" width="18" height="24" rx="4" fill="#e7e3bf" stroke="#000000" strokeWidth="1.5" />
        <rect x="56" y="38" width="18" height="34" rx="4" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
        <rect x="82" y="42" width="18" height="30" rx="4" fill="#02bbff" stroke="#000000" strokeWidth="1.5" />
        <rect x="108" y="26" width="18" height="46" rx="4" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
        <rect x="134" y="20" width="18" height="52" rx="4" fill="#02bbff" stroke="#000000" strokeWidth="1.5" />
      </svg>
    ),
  },
]

export default function HowItWorksSection() {
  return (
    <section className="fd-section">
      <Container>
        <Reveal>
          <h2 className="fd-heading max-w-2xl uppercase">
            Three steps to a calmer workday.
          </h2>
        </Reveal>

        <div className="mt-[40px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 60}>
              <div
                className={`flex h-full flex-col justify-between rounded-[16px] border border-static-black p-[24px] ${step.bgClass}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[48px] leading-none font-black tracking-tight text-static-black"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {step.number}
                    </span>
                    <span className="rounded-[16px] border border-static-black bg-card-white px-[12px] py-[4px] text-xs font-bold text-static-black">
                      Step {idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-[20px] text-xl font-bold tracking-tight text-static-black">
                    {step.title}
                  </h3>
                  <p className="mt-[8px] text-sm font-medium leading-relaxed text-static-black/85 md:text-base">
                    {step.copy}
                  </p>
                </div>

                <div className="mt-[24px]">{step.illustration}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
