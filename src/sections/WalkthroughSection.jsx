import { BarChart3, CheckSquare, LayoutDashboard, Users } from 'lucide-react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import Tabs from '../components/Tabs'
import AnalyticsMock from '../mockups/AnalyticsMock'
import CustomersMock from '../mockups/CustomersMock'
import DashboardMock from '../mockups/DashboardMock'
import TasksMock from '../mockups/TasksMock'

const WALKTHROUGH_TABS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    content: (
      <div className="fd-tab-fade">
        <DashboardMock />
      </div>
    ),
  },
  {
    id: 'customers',
    label: 'Customers',
    icon: Users,
    content: (
      <div className="fd-tab-fade">
        <CustomersMock />
      </div>
    ),
  },
  {
    id: 'tasks',
    label: 'Tasks',
    icon: CheckSquare,
    content: (
      <div className="fd-tab-fade">
        <TasksMock />
      </div>
    ),
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    content: (
      <div className="fd-tab-fade">
        <AnalyticsMock />
      </div>
    ),
  },
]

export default function WalkthroughSection() {
  return (
    <section id="product" className="fd-section">
      <Container>
        <Reveal>
          <h2 className="fd-heading uppercase">See it in action.</h2>
          <p className="mt-3 max-w-xl text-base font-medium text-hairline-smoke md:text-lg">
            Switch between views to see how customer records, daily tasks, and revenue fit together.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <div className="pr-2 pb-2">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-[38px] border border-static-black bg-sticker-khaki"
              />
              <div className="relative rounded-[38px] border border-static-black bg-card-white p-4 sm:p-6">
                <Tabs tabs={WALKTHROUGH_TABS} label="Product walkthrough views" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
