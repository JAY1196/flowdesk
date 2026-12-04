import { CheckCircle2, Clock, FileText, Mail, PhoneCall, Plus, TrendingUp, UserPlus } from 'lucide-react'
import MockupFrame from './MockupFrame'

const KPIS = [
  {
    label: 'Active customers',
    value: '148',
    chip: '+12.4%',
    cardBg: 'bg-toxic-lime',
    chipBg: 'bg-card-white',
    sparkline: '0,22 14,19 28,21 42,14 56,16 70,10 84,6',
  },
  {
    label: 'Open tasks',
    value: '24',
    chip: '6 due today',
    cardBg: 'bg-voltage-cyan',
    chipBg: 'bg-card-white',
    sparkline: '0,10 14,14 28,12 42,18 56,15 70,13 84,11',
  },
  {
    label: 'Follow-ups today',
    value: '7',
    chip: 'On track',
    cardBg: 'bg-sticker-khaki',
    chipBg: 'bg-card-white',
    sparkline: '0,18 14,16 28,19 42,12 56,14 70,9 84,8',
  },
  {
    label: 'Monthly revenue',
    value: '₹4,82,500',
    chip: '+18.2%',
    cardBg: 'bg-riot-pink',
    chipBg: 'bg-card-white',
    sparkline: '0,24 14,20 28,17 42,15 56,11 70,8 84,4',
  },
]

const FOLLOW_UPS = [
  {
    initials: 'RN',
    avatarBg: 'bg-riot-pink',
    name: 'Riya Nair',
    task: 'Send Q4 retainer proposal · Malabar Roasters',
    time: '11:30 AM',
    status: 'Due soon',
    statusBg: 'bg-toxic-lime',
  },
  {
    initials: 'VK',
    avatarBg: 'bg-voltage-cyan',
    name: 'Vikram Kulkarni',
    task: 'Onboarding check-in call · Deccan Craft',
    time: '02:00 PM',
    status: 'Scheduled',
    statusBg: 'bg-sticker-khaki',
  },
  {
    initials: 'SP',
    avatarBg: 'bg-toxic-lime',
    name: 'Sneha Patel',
    task: 'Confirm invoice #1048 · Narmada Textiles',
    time: '04:15 PM',
    status: 'Overdue',
    statusBg: 'bg-riot-pink',
  },
  {
    initials: 'AD',
    avatarBg: 'bg-sticker-khaki',
    name: 'Arjun Deshmukh',
    task: 'Share updated delivery timeline · Konkan Goods',
    time: '05:30 PM',
    status: 'Done',
    statusBg: 'bg-voltage-cyan',
  },
]

const ACTIVITIES = [
  {
    icon: UserPlus,
    iconBg: 'bg-toxic-lime',
    text: 'Added new customer Verve Packaging Co.',
    time: '14m ago',
  },
  {
    icon: CheckCircle2,
    iconBg: 'bg-voltage-cyan',
    text: 'Meera completed "Finalize November GST summary"',
    time: '1h ago',
  },
  {
    icon: Mail,
    iconBg: 'bg-riot-pink',
    text: 'Follow-up reminder sent for Malabar Roasters',
    time: '2h ago',
  },
  {
    icon: PhoneCall,
    iconBg: 'bg-sticker-khaki',
    text: 'Logged 18-min discovery call with Tara Foods',
    time: '4h ago',
  },
]

const WEEKLY_LABELS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12']

export default function DashboardMock({ className = '' }) {
  return (
    <MockupFrame
      activeNav="Dashboard"
      ariaLabel="FlowDesk dashboard interface preview showing KPIs, a 12-week revenue area chart, today's follow-ups, and recent team activity using sample data"
      className={className}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-static-black">Good morning, Aarav</h3>
          <p className="text-xs text-hairline-smoke">Friday, 4 Dec · Here is what needs attention today</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-card-white px-3.5 py-1.5 text-xs font-medium text-static-black">
            <FileText className="h-3.5 w-3.5" />
            <span>Export</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-toxic-lime px-3.5 py-1.5 text-xs font-bold text-static-black">
            <Plus className="h-3.5 w-3.5" />
            <span>New task</span>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="mt-5 grid grid-cols-4 gap-3.5">
        {KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-[16px] border border-static-black p-3.5 ${kpi.cardBg}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-static-black">{kpi.label}</span>
              <span
                className={`rounded-[16px] border border-static-black px-2 py-0.5 text-[11px] font-bold text-static-black ${kpi.chipBg}`}
              >
                {kpi.chip}
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <span className="text-xl font-black tracking-tight text-static-black">{kpi.value}</span>
              <svg width="84" height="28" viewBox="0 0 84 28" fill="none" className="shrink-0">
                <polyline
                  points={kpi.sparkline}
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Middle row: Main area chart + Recent activity */}
      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* 12-week revenue area chart */}
        <div className="col-span-8 rounded-[16px] border border-static-black bg-sticker-khaki p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-static-black">Weekly Revenue Trend</div>
              <div className="text-xs text-static-black/75">Last 12 weeks · Billed invoices</div>
            </div>
            <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-toxic-lime px-2.5 py-1 text-xs font-bold text-static-black">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+18.2% vs prior</span>
            </div>
          </div>

          <div className="mt-3 rounded-[12px] border border-static-black bg-card-white p-3">
            <svg viewBox="0 0 520 170" className="h-40 w-full overflow-visible">
              {/* Y gridlines */}
              {[
                { y: 20, label: '₹1.4L' },
                { y: 55, label: '₹1.1L' },
                { y: 90, label: '₹80k' },
                { y: 125, label: '₹50k' },
              ].map((row) => (
                <g key={row.label}>
                  <line
                    x1="44"
                    y1={row.y}
                    x2="510"
                    y2={row.y}
                    stroke="#000000"
                    strokeOpacity="0.15"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="36"
                    y={row.y + 4}
                    textAnchor="end"
                    fill="#000000"
                    fontSize="11"
                    fontWeight="500"
                  >
                    {row.label}
                  </text>
                </g>
              ))}

              {/* Flat saturated area + bold black stroke */}
              <path
                d="M52,118 L93,108 L134,112 L175,92 L216,86 L257,94 L298,74 L339,65 L380,69 L421,48 L462,38 L503,26 L503,138 L52,138 Z"
                fill="#02bbff"
                fillOpacity="0.35"
              />
              <path
                d="M52,118 L93,108 L134,112 L175,92 L216,86 L257,94 L298,74 L339,65 L380,69 L421,48 L462,38 L503,26"
                fill="none"
                stroke="#000000"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Highlight dot */}
              <circle cx="503" cy="26" r="5" fill="#adff02" stroke="#000000" strokeWidth="1.5" />

              {/* X labels */}
              {WEEKLY_LABELS.map((w, i) => (
                <text
                  key={w}
                  x={52 + i * 41}
                  y="156"
                  textAnchor="middle"
                  fill="#000000"
                  fontSize="11"
                  fontWeight="500"
                >
                  {w}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Recent activity */}
        <div className="col-span-4 rounded-[16px] border border-static-black bg-card-white p-4">
          <div className="text-sm font-bold text-static-black">Recent activity</div>
          <div className="mt-3 space-y-3">
            {ACTIVITIES.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.text} className="flex items-start gap-2.5">
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px] border border-static-black text-static-black ${item.iconBg}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs leading-snug font-medium text-static-black">{item.text}</p>
                    <span className="text-xs text-hairline-smoke">{item.time}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Today's follow-ups */}
      <div className="mt-4 rounded-[16px] border border-static-black bg-card-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-static-black" />
            <span className="text-sm font-bold text-static-black">Today&apos;s follow-ups</span>
          </div>
          <span className="text-xs font-medium text-hairline-smoke">4 of 7 shown</span>
        </div>

        <div className="mt-3 divide-y divide-static-black/15">
          {FOLLOW_UPS.map((row) => (
            <div key={row.name} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border border-static-black text-xs font-bold text-static-black ${row.avatarBg}`}
                >
                  {row.initials}
                </span>
                <div>
                  <div className="text-xs font-bold text-static-black">{row.name}</div>
                  <div className="text-xs text-hairline-smoke">{row.task}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-static-black">{row.time}</span>
                <span
                  className={`rounded-[16px] border border-static-black px-2.5 py-0.5 text-xs font-bold text-static-black ${row.statusBg}`}
                >
                  {row.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MockupFrame>
  )
}
