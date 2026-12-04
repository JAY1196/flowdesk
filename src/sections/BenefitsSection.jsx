import { Clock, Eye, FolderCheck, Zap } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'

const BENEFITS = [
  {
    title: 'Less manual work',
    description: 'Replace scattered spreadsheets and repeated status updates with one shared workflow.',
    icon: Zap,
    bgClass: 'bg-toxic-lime',
  },
  {
    title: 'Better organization',
    description: 'Keep every customer profile, note, and assigned task structured in one place.',
    icon: FolderCheck,
    bgClass: 'bg-card-white',
  },
  {
    title: 'Clear visibility',
    description: 'See what is due today, who owns each task, and where every account stands.',
    icon: Eye,
    bgClass: 'bg-sticker-khaki',
  },
  {
    title: 'Faster customer follow-ups',
    description: 'Spot upcoming reminders early so client conversations never slip through the cracks.',
    icon: Clock,
    bgClass: 'bg-voltage-cyan',
  },
]

export default function BenefitsSection() {
  return (
    <section className="fd-section">
      <Container>
        <Reveal>
          <h2 className="fd-heading max-w-2xl uppercase">
            Why teams choose FlowDesk.
          </h2>
        </Reveal>

        <div className="mt-[40px] grid grid-cols-1 gap-[24px] md:grid-cols-2">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon
            return (
              <Reveal key={benefit.title} delay={idx * 60}>
                <div
                  className={`flex h-full flex-col justify-between rounded-[16px] border border-static-black p-[24px] ${benefit.bgClass}`}
                >
                  <Icon className="h-[28px] w-[28px] text-static-black" strokeWidth={1.5} aria-hidden="true" />
                  <div className="mt-[20px]">
                    <h3 className="text-xl font-bold tracking-tight text-static-black md:text-2xl">
                      {benefit.title}
                    </h3>
                    <p className="mt-[8px] text-sm font-medium leading-relaxed text-static-black/85 md:text-base">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
