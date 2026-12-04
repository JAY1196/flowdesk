import { Mail, MapPin, Phone, Plus, Search, Tag } from 'lucide-react'
import MockupFrame from './MockupFrame'

const FILTERS = [
  { label: 'All', count: '148', active: true },
  { label: 'Active', count: '96', active: false },
  { label: 'Lead', count: '38', active: false },
  { label: 'Inactive', count: '14', active: false },
]

const CUSTOMERS = [
  {
    initials: 'VK',
    avatarBg: 'bg-voltage-cyan',
    name: 'Vikram Kulkarni',
    company: 'Deccan Craft LLP',
    status: 'Active',
    statusBg: 'bg-toxic-lime',
    lastContact: '2h ago',
    owner: 'AM',
    value: '₹1,24,000',
    selected: false,
  },
  {
    initials: 'RN',
    avatarBg: 'bg-riot-pink',
    name: 'Riya Nair',
    company: 'Malabar Roasters',
    status: 'Active',
    statusBg: 'bg-toxic-lime',
    lastContact: 'Today',
    owner: 'MR',
    value: '₹92,500',
    selected: true,
  },
  {
    initials: 'SP',
    avatarBg: 'bg-sticker-khaki',
    name: 'Sneha Patel',
    company: 'Narmada Textiles',
    status: 'Lead',
    statusBg: 'bg-voltage-cyan',
    lastContact: 'Yesterday',
    owner: 'AM',
    value: '₹68,000',
    selected: false,
  },
  {
    initials: 'AD',
    avatarBg: 'bg-toxic-lime',
    name: 'Arjun Deshmukh',
    company: 'Konkan Goods',
    status: 'Active',
    statusBg: 'bg-toxic-lime',
    lastContact: '3d ago',
    owner: 'SK',
    value: '₹1,48,000',
    selected: false,
  },
  {
    initials: 'PG',
    avatarBg: 'bg-riot-pink',
    name: 'Priya Gupta',
    company: 'Verve Packaging',
    status: 'Lead',
    statusBg: 'bg-voltage-cyan',
    lastContact: '4d ago',
    owner: 'MR',
    value: '₹45,000',
    selected: false,
  },
  {
    initials: 'KS',
    avatarBg: 'bg-voltage-cyan',
    name: 'Kabir Sharma',
    company: 'Tara Foods',
    status: 'Active',
    statusBg: 'bg-toxic-lime',
    lastContact: '5d ago',
    owner: 'AM',
    value: '₹84,200',
    selected: false,
  },
  {
    initials: 'NM',
    avatarBg: 'bg-card-white',
    name: 'Neha Menon',
    company: 'Sahyadri Organics',
    status: 'Inactive',
    statusBg: 'bg-sticker-khaki',
    lastContact: '2w ago',
    owner: 'SK',
    value: '₹28,500',
    selected: false,
  },
  {
    initials: 'RB',
    avatarBg: 'bg-toxic-lime',
    name: 'Rohan Bose',
    company: 'Hooghly Logistics',
    status: 'Active',
    statusBg: 'bg-toxic-lime',
    lastContact: '6d ago',
    owner: 'MR',
    value: '₹1,12,000',
    selected: false,
  },
]

const TIMELINE = [
  {
    title: 'Sent Q4 retainer proposal',
    meta: 'Email · Today, 10:15 AM',
    dotBg: 'bg-riot-pink',
  },
  {
    title: 'Reviewed monthly order volume',
    meta: 'Call (14m) · 2 days ago',
    dotBg: 'bg-toxic-lime',
  },
  {
    title: 'Updated billing contact details',
    meta: 'Note · 28 Nov',
    dotBg: 'bg-voltage-cyan',
  },
]

export default function CustomersMock({ className = '' }) {
  return (
    <MockupFrame
      activeNav="Customers"
      ariaLabel="FlowDesk customers directory preview with search, status filters, an 8-row customer table, and a customer detail panel using sample data"
      className={className}
    >
      {/* Top toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-static-black">Customers</h3>
          <p className="text-xs text-hairline-smoke">148 total records · Updated 2 mins ago</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-toxic-lime px-3.5 py-1.5 text-xs font-bold text-static-black">
          <Plus className="h-3.5 w-3.5" />
          <span>Add customer</span>
        </div>
      </div>

      {/* Search + filter chips */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex w-64 items-center gap-2 rounded-[16px] border border-static-black bg-paper-cream px-3.5 py-1.5 text-xs text-hairline-smoke">
          <Search className="h-3.5 w-3.5 text-static-black" />
          <span>Filter by name or company…</span>
        </div>
        <div className="flex items-center gap-1.5">
          {FILTERS.map((f) => (
            <div
              key={f.label}
              className={`flex items-center gap-1.5 rounded-[16px] border border-static-black px-3 py-1 text-xs ${
                f.active
                  ? 'bg-voltage-cyan font-bold text-static-black'
                  : 'bg-card-white font-medium text-static-black'
              }`}
            >
              <span>{f.label}</span>
              <span className="text-[11px] opacity-80">{f.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Table + Right detail panel */}
      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* 8-row table */}
        <div className="col-span-8 overflow-hidden rounded-[16px] border border-static-black bg-card-white">
          <div className="grid grid-cols-12 border-b border-static-black bg-paper-cream px-3.5 py-2.5 text-xs font-bold text-static-black">
            <div className="col-span-4">Customer</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Contact</div>
            <div className="col-span-2 text-center">Owner</div>
            <div className="col-span-2 text-right">Value</div>
          </div>

          <div className="divide-y divide-static-black/15">
            {CUSTOMERS.map((row) => (
              <div
                key={row.name}
                className={`grid grid-cols-12 items-center px-3.5 py-2.5 text-xs ${
                  row.selected ? 'bg-sticker-khaki' : 'bg-card-white'
                }`}
              >
                <div className="col-span-4 flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-static-black text-[11px] font-bold text-static-black ${row.avatarBg}`}
                  >
                    {row.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-static-black">{row.name}</div>
                    <div className="truncate text-[11px] text-hairline-smoke">{row.company}</div>
                  </div>
                </div>
                <div className="col-span-2">
                  <span
                    className={`inline-block rounded-[16px] border border-static-black px-2 py-0.5 text-[11px] font-bold text-static-black ${row.statusBg}`}
                  >
                    {row.status}
                  </span>
                </div>
                <div className="col-span-2 text-xs text-hairline-smoke">{row.lastContact}</div>
                <div className="col-span-2 flex justify-center">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-static-black bg-paper-cream text-[10px] font-bold text-static-black">
                    {row.owner}
                  </span>
                </div>
                <div className="col-span-2 text-right text-xs font-bold text-static-black">{row.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right-hand detail panel */}
        <div className="col-span-4 flex flex-col justify-between rounded-[16px] border border-static-black bg-sticker-khaki p-4">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-static-black bg-riot-pink text-xs font-bold text-static-black">
                  RN
                </span>
                <div>
                  <div className="text-sm font-bold text-static-black">Riya Nair</div>
                  <div className="text-xs text-static-black/80">Malabar Roasters</div>
                </div>
              </div>
              <span className="rounded-[16px] border border-static-black bg-toxic-lime px-2.5 py-0.5 text-[11px] font-bold text-static-black">
                Active
              </span>
            </div>

            <div className="mt-4 space-y-2 border-y border-static-black/20 py-3 text-xs text-static-black">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate font-medium">riya@malabarroasters.demo</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span className="font-medium">+91 98200 41290</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="font-medium">Kochi, Kerala</span>
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-static-black">
                <Tag className="h-3.5 w-3.5" />
                <span>Tags</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['Retainer', 'Wholesale', 'Priority'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-[11px] font-bold text-static-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs font-bold text-static-black">Recent interactions</div>
              <div className="mt-2.5 space-y-2.5">
                {TIMELINE.map((item) => (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <span
                      className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-static-black ${item.dotBg}`}
                    />
                    <div>
                      <div className="text-xs font-bold text-static-black">{item.title}</div>
                      <div className="text-[11px] text-static-black/75">{item.meta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-[12px] border border-static-black bg-card-white px-3 py-2 text-xs">
            <span className="font-medium text-hairline-smoke">Annual value</span>
            <span className="font-black text-static-black">₹92,500</span>
          </div>
        </div>
      </div>
    </MockupFrame>
  )
}
