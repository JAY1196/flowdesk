import Container from '../components/Container'
import Reveal from '../components/Reveal'
import { CORE_FEATURES } from '../data/features'

function FeatureMiniTile({ id }) {
  if (id === 'customer-management') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-[12px] border border-static-black bg-card-white p-3.5 text-xs"
      >
        <div className="flex items-center justify-between border-b border-static-black/15 pb-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-static-black bg-riot-pink text-[10px] font-bold">
              RN
            </span>
            <span className="font-bold text-static-black">Riya Nair · Malabar Roasters</span>
          </div>
          <span className="rounded-[16px] border border-static-black bg-toxic-lime px-2 py-0.5 text-[10px] font-bold">
            Active
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-hairline-smoke">
          <span>Last contact: Today, 10:15 AM</span>
          <span className="font-bold text-static-black">₹92,500</span>
        </div>
      </div>
    )
  }

  if (id === 'task-management') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 space-y-2 rounded-[12px] border border-static-black bg-card-white p-3.5 text-xs"
      >
        <div className="flex items-center justify-between rounded-[8px] border border-static-black bg-paper-cream px-2.5 py-1.5">
          <span className="font-bold text-static-black">Send Q4 pricing</span>
          <span className="rounded-[16px] border border-static-black bg-riot-pink px-2 py-0.5 text-[10px] font-bold">
            Today
          </span>
        </div>
        <div className="flex items-center justify-between rounded-[8px] border border-static-black bg-paper-cream px-2.5 py-1.5">
          <span className="font-bold text-static-black">Kickoff call · Verve</span>
          <span className="rounded-[16px] border border-static-black bg-voltage-cyan px-2 py-0.5 text-[10px] font-bold">
            6 Dec
          </span>
        </div>
      </div>
    )
  }

  if (id === 'business-analytics') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-[12px] border border-static-black bg-card-white p-3.5"
      >
        <svg viewBox="0 0 220 64" className="h-14 w-full">
          <rect x="8" y="34" width="24" height="24" rx="4" fill="#e7e3bf" stroke="#000000" strokeWidth="1.5" />
          <rect x="44" y="24" width="24" height="34" rx="4" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
          <rect x="80" y="28" width="24" height="30" rx="4" fill="#02bbff" stroke="#000000" strokeWidth="1.5" />
          <rect x="116" y="16" width="24" height="42" rx="4" fill="#fa00ff" stroke="#000000" strokeWidth="1.5" />
          <rect x="152" y="10" width="24" height="48" rx="4" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
          <rect x="188" y="4" width="24" height="54" rx="4" fill="#02bbff" stroke="#000000" strokeWidth="1.5" />
        </svg>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 flex items-center justify-between gap-3 rounded-[12px] border border-static-black bg-card-white p-3.5 text-xs"
    >
      <div className="flex -space-x-2">
        {[
          { initials: 'AM', bg: 'bg-toxic-lime' },
          { initials: 'MR', bg: 'bg-voltage-cyan' },
          { initials: 'SK', bg: 'bg-sticker-khaki' },
        ].map((m) => (
          <span
            key={m.initials}
            className={`flex h-7 w-7 items-center justify-center rounded-full border border-static-black text-[10px] font-bold text-static-black ${m.bg}`}
          >
            {m.initials}
          </span>
        ))}
      </div>
      <span className="rounded-[16px] border border-static-black bg-paper-cream px-2.5 py-1 text-[11px] font-bold text-static-black">
        Shared timeline · 3 updates
      </span>
    </div>
  )
}

export default function CoreFeaturesSection() {
  return (
    <section id="features" className="fd-section">
      <Container>
        <Reveal>
          <h2 className="fd-heading max-w-2xl uppercase">
            Everything Your Small Team Needs.
          </h2>
        </Reveal>

        <div className="mt-[40px] grid grid-cols-1 gap-6 md:grid-cols-12">
          {CORE_FEATURES.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Reveal key={feature.id} delay={idx * 60} className={feature.colSpan}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[16px] border border-static-black p-6 ${feature.bgClass}`}
                >
                  <div>
                    <Icon className="h-7 w-7 text-static-black" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-static-black">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-static-black/85 md:text-base">
                      {feature.description}
                    </p>
                  </div>

                  <FeatureMiniTile id={feature.id} />
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
