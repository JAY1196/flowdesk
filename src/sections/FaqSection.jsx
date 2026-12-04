import Accordion from '../components/Accordion'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import { FAQS } from '../data/faqs'

export default function FaqSection() {
  return (
    <section id="resources" className="fd-section">
      <Container>
        <div className="mx-auto max-w-[780px]">
          <Reveal>
            <h2 className="fd-heading uppercase">Questions, answered.</h2>
            <p className="mt-[12px] text-base font-medium text-hairline-smoke">
              Straightforward details about how this FlowDesk demonstration works.
            </p>
          </Reveal>

          <Reveal delay={80} className="mt-[32px]">
            <Accordion items={FAQS} defaultOpenId="what-is-flowdesk" />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
