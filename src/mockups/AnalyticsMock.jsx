import { Calendar, Download } from 'lucide-react'
import MockupFrame from './MockupFrame'

const MONTHS = [
  { label: 'Jun', count: 14, height: 52, fill: '#e7e3bf' },
  { label: 'Jul', count: 19, height: 70, fill: '#adff02' },
  { label: 'Aug', count: 17, height: 62, fill: '#02bbff' },
  { label: 'Sep', count: 24, height: 88, fill: '#fa00ff' },
  { label: 'Oct', count: 29, height: 106, fill: '#adff02' },
  { label: 'Nov', count: 34, height: 124, fill: '#02bbff' },
]

const STATUS_SEGMENTS = [
  { label: 'Active', count: 96, pct: '65%', color: '#adff02', dash: '170 264', offset: '0' },
  { label: 'Lead', count: 30, pct: '20%', color: '#02bbff', dash: '53 264', offset: '-170' },
  { label: 'Onboarding', count: 14, pct: '10%', color: '#fa00ff', dash: '26 264', offset: '-223' },
  { label: 'Inactive', count: 8, pct: '5%', color: '#e7e3bf', dash: '15 264', offset: '-249' },
]

const TOP_CUSTOMERS = [
  { name: 'Konkan Goods', owner: 'Arjun D.', value: '₹1,48,000', share: '92%', barBg: 'bg-riot-pink' },
  { name: 'Deccan Craft LLP', owner: 'Vikram K.', value: '₹1,24,000', share: '78%', barBg: 'bg-voltage-cyan' },
  { name: 'Hooghly Logistics', owner: 'Rohan B.', value: '₹1,12,000', share: '70%', barBg: 'bg-toxic-lime' },
  { name: 'Malabar Roasters', owner: 'Riya N.', value: '₹92,500', share: '58%', barBg: 'bg-sticker-khaki' },
]

export default function AnalyticsMock({ className = '' }) {
  return (
    <MockupFrame
      activeNav="Analytics"
      ariaLabel="FlowDesk analytics overview showing customers added per month bar chart, revenue vs target line chart, customer status donut chart, and top customers list using sample data"
      className={className}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-static-black">Business Analytics</h3>
          <p className="text-xs text-hairline-smoke">Customer growth, revenue pacing &amp; account mix</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-sticker-khaki px-3.5 py-1.5 text-xs font-bold text-static-black">
            <Calendar className="h-3.5 w-3.5" />
            <span>Jun – Nov · Last 6 months</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-card-white px-3.5 py-1.5 text-xs font-medium text-static-black">
            <Download className="h-3.5 w-3.5" />
            <span>CSV</span>
          </div>
        </div>
      </div>

      {/* Top row: Bar chart + Line chart */}
      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* Bar chart: Customers added per month */}
        <div className="col-span-6 rounded-[16px] border border-static-black bg-voltage-cyan p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-static-black">Customers added / month</div>
              <div className="text-xs text-static-black/80">137 new accounts in 6 months</div>
            </div>
            <span className="rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-xs font-bold text-static-black">
              Peak: 34
            </span>
          </div>

          <div className="mt-3 rounded-[12px] border border-static-black bg-card-white p-2.5">
            <svg viewBox="0 0 380 175" className="h-40 w-full">
              {[
                { y: 25, label: '35' },
                { y: 65, label: '25' },
                { y: 105, label: '15' },
                { y: 145, label: '0' },
              ].map((row) => (
                <g key={row.label}>
                  <line
                    x1="34"
                    y1={row.y}
                    x2="365"
                    y2={row.y}
                    stroke="#000000"
                    strokeOpacity={row.label === '0' ? '1' : '0.15'}
                    strokeWidth={row.label === '0' ? '1.5' : '1'}
                    strokeDasharray={row.label === '0' ? undefined : '3 3'}
                  />
                  <text x="26" y={row.y + 4} textAnchor="end" fill="#000000" fontSize="11" fontWeight="500">
                    {row.label}
                  </text>
                </g>
              ))}

              {MONTHS.map((m, i) => {
                const x = 52 + i * 52
                const y = 145 - m.height
                return (
                  <g key={m.label}>
                    <rect
                      x={x}
                      y={y}
                      width="28"
                      height={m.height}
                      rx="6"
                      fill={m.fill}
                      stroke="#000000"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 14}
                      y={y - 6}
                      textAnchor="middle"
                      fill="#000000"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {m.count}
                    </text>
                    <text x={x + 14} y="164" textAnchor="middle" fill="#000000" fontSize="11" fontWeight="500">
                      {m.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Line chart: Revenue vs Target */}
        <div className="col-span-6 rounded-[16px] border border-static-black bg-sticker-khaki p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-static-black">Revenue vs Target</div>
              <div className="text-xs text-static-black/80">Monthly billed vs planned goal</div>
            </div>
            <div className="flex items-center gap-3 rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-[11px] font-bold text-static-black">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full border border-static-black bg-toxic-lime" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-3 bg-static-black" />
                Target
              </span>
            </div>
          </div>

          <div className="mt-3 rounded-[12px] border border-static-black bg-card-white p-2.5">
            <svg viewBox="0 0 380 175" className="h-40 w-full">
              {[
                { y: 25, label: '₹5L' },
                { y: 65, label: '₹4L' },
                { y: 105, label: '₹3L' },
                { y: 145, label: '₹2L' },
              ].map((row) => (
                <g key={row.label}>
                  <line
                    x1="38"
                    y1={row.y}
                    x2="365"
                    y2={row.y}
                    stroke="#000000"
                    strokeOpacity="0.15"
                    strokeDasharray="3 3"
                  />
                  <text x="30" y={row.y + 4} textAnchor="end" fill="#000000" fontSize="11" fontWeight="500">
                    {row.label}
                  </text>
                </g>
              ))}

              {/* Target dashed line */}
              <path
                d="M54,116 L112,104 L170,92 L228,80 L286,68 L344,54"
                fill="none"
                stroke="#6e6e6e"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Revenue solid bold black line */}
              <path
                d="M54,122 L112,100 L170,96 L228,68 L286,52 L344,32"
                fill="none"
                stroke="#000000"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {[
                { x: 54, y: 122 },
                { x: 112, y: 100 },
                { x: 170, y: 96 },
                { x: 228, y: 68 },
                { x: 286, y: 52 },
                { x: 344, y: 32 },
              ].map((pt, idx) => (
                <g key={MONTHS[idx].label}>
                  <circle cx={pt.x} cy={pt.y} r="4.5" fill="#adff02" stroke="#000000" strokeWidth="1.5" />
                  <text x={pt.x} y="164" textAnchor="middle" fill="#000000" fontSize="11" fontWeight="500">
                    {MONTHS[idx].label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom row: Donut chart + Top customers */}
      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* Donut chart */}
        <div className="col-span-6 rounded-[16px] border border-static-black bg-riot-pink p-4">
          <div className="text-sm font-bold text-static-black">Customers by status</div>
          <div className="mt-3 flex items-center gap-6 rounded-[12px] border border-static-black bg-card-white p-3.5">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="14"
                />
                {STATUS_SEGMENTS.map((seg) => (
                  <circle
                    key={seg.label}
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="11"
                    strokeDasharray={seg.dash}
                    strokeDashoffset={seg.offset}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-black text-static-black">148</span>
                <span className="text-[11px] font-medium text-hairline-smoke">Total</span>
              </div>
            </div>

            <div className="flex-1 space-y-2">
              {STATUS_SEGMENTS.map((seg) => (
                <div key={seg.label} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full border border-static-black"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="font-bold text-static-black">{seg.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-static-black">{seg.count}</span>
                    <span className="w-8 text-right text-[11px] text-hairline-smoke">{seg.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top customers mini list */}
        <div className="col-span-6 rounded-[16px] border border-static-black bg-toxic-lime p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-bold text-static-black">Top customers</div>
            <span className="rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-[11px] font-bold text-static-black">
              Annual value
            </span>
          </div>
          <div className="mt-3 space-y-2.5 rounded-[12px] border border-static-black bg-card-white p-3.5">
            {TOP_CUSTOMERS.map((cust) => (
              <div key={cust.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-static-black">{cust.name}</span>
                    <span className="ml-2 text-[11px] text-hairline-smoke">· {cust.owner}</span>
                  </div>
                  <span className="font-black text-static-black">{cust.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full border border-static-black bg-paper-cream">
                  <div
                    className={`h-full border-r border-static-black ${cust.barBg}`}
                    style={{ width: cust.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupFrame>
  )
}
