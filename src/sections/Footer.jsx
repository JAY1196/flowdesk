import Container from '../components/Container'

const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '#product' },
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Small Teams', href: '#solutions' },
      { label: 'Customer Tracking', href: '#features' },
      { label: 'Daily Operations', href: '#product' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', href: '#resources' },
      { label: 'Walkthrough', href: '#product' },
      { label: 'How It Works', href: '#solutions' },
    ],
  },
  {
    title: 'Company',
    items: ['About Demo', 'Portfolio Showcase'],
  },
  {
    title: 'Contact',
    items: ['hello@flowdesk.demo', 'Bengaluru · Demo HQ'],
  },
]

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="pt-[32px] pb-[48px]">
      <Container>
        <div className="rounded-[46px] border border-static-black bg-surface-graphite px-[24px] py-[48px] text-card-white sm:px-[40px] md:px-[56px]">
          <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-12">
            {/* Brand summary */}
            <div className="lg:col-span-4">
              <a href="#top" className="inline-flex items-center gap-[10px]" aria-label="FlowDesk home">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <rect
                    x="1"
                    y="1"
                    width="30"
                    height="30"
                    rx="8"
                    fill="#adff02"
                    stroke="#000000"
                    strokeWidth="1.5"
                  />
                  <path d="M10 9.5H22V12.5H13.5V15H20V18H13.5V23H10V9.5Z" fill="#000000" />
                </svg>
                <span className="text-lg font-bold tracking-tight text-card-white">FlowDesk</span>
              </a>
              <p className="mt-[14px] max-w-xs text-sm leading-relaxed text-card-white/80">
                One simple workspace to manage customers, organize tasks, and keep small business operations moving.
              </p>
            </div>

            {/* 5 link columns */}
            <div className="grid grid-cols-2 gap-[24px] sm:grid-cols-3 md:grid-cols-5 lg:col-span-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-toxic-lime">
                    {col.title}
                  </h3>
                  <ul className="mt-[12px] space-y-[8px]">
                    {col.links
                      ? col.links.map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              className="text-sm text-card-white/85 transition-colors hover:text-toxic-lime"
                            >
                              {link.label}
                            </a>
                          </li>
                        ))
                      : col.items.map((item) => (
                          <li key={item}>
                            <span className="text-sm text-card-white/75">{item}</span>
                          </li>
                        ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-[40px] flex flex-col items-start justify-between gap-[16px] border-t border-card-white/20 pt-[24px] text-xs text-card-white/80 sm:flex-row sm:items-center">
            <p>© FlowDesk — a fictional product built as a portfolio demonstration.</p>
            <div className="flex items-center gap-[16px]">
              <button
                type="button"
                onClick={() => onOpenLegal?.('privacy')}
                className="cursor-pointer font-medium text-card-white/85 underline-offset-4 hover:text-toxic-lime hover:underline"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal?.('terms')}
                className="cursor-pointer font-medium text-card-white/85 underline-offset-4 hover:text-toxic-lime hover:underline"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
