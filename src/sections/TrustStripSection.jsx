import Container from '../components/Container'
import Reveal from '../components/Reveal'

const FICTIONAL_BRANDS = [
  'Malabar Roasters',
  'Deccan Craft',
  'Narmada Textiles',
  'Konkan Goods',
  'Tara Foods',
]

export default function TrustStripSection() {
  return (
    <section className="py-[40px] md:py-[56px]">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <p className="max-w-xl text-base font-bold text-static-black md:text-lg">
            Built for small teams that have outgrown spreadsheets and sticky notes.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {FICTIONAL_BRANDS.map((brand) => (
              <span
                key={brand}
                className="rounded-[16px] border border-static-black bg-card-white px-4 py-2 text-sm font-bold tracking-tight text-static-black"
              >
                {brand}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-hairline-smoke">
            Illustrative brands — not real customers.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
