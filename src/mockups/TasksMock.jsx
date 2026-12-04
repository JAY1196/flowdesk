import { Calendar, Filter, Plus } from 'lucide-react'
import MockupFrame from './MockupFrame'

const COLUMNS = [
  {
    id: 'todo',
    title: 'To do',
    count: 3,
    colBg: 'bg-paper-cream',
    dotBg: 'bg-sticker-khaki',
    cards: [
      {
        title: 'Prepare Q4 renewal deck for Deccan Craft',
        tag: 'Sales',
        tagBg: 'bg-voltage-cyan',
        due: 'Today',
        priority: 'bg-riot-pink',
        assignees: [
          { initials: 'AM', bg: 'bg-toxic-lime' },
          { initials: 'MR', bg: 'bg-voltage-cyan' },
        ],
      },
      {
        title: 'Audit pending November invoices',
        tag: 'Billing',
        tagBg: 'bg-sticker-khaki',
        due: 'Tomorrow',
        priority: 'bg-toxic-lime',
        assignees: [{ initials: 'SK', bg: 'bg-riot-pink' }],
      },
      {
        title: 'Update onboarding checklist template',
        tag: 'Ops',
        tagBg: 'bg-toxic-lime',
        due: '8 Dec',
        priority: 'bg-voltage-cyan',
        assignees: [{ initials: 'MR', bg: 'bg-sticker-khaki' }],
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In progress',
    count: 3,
    colBg: 'bg-sticker-khaki',
    dotBg: 'bg-voltage-cyan',
    cards: [
      {
        title: 'Send revised pricing to Narmada Textiles',
        tag: 'Follow-up',
        tagBg: 'bg-toxic-lime',
        due: 'Today',
        priority: 'bg-riot-pink',
        assignees: [{ initials: 'AM', bg: 'bg-voltage-cyan' }],
        dragging: true,
      },
      {
        title: 'Schedule kickoff call with Verve Packaging',
        tag: 'Onboarding',
        tagBg: 'bg-voltage-cyan',
        due: '6 Dec',
        priority: 'bg-toxic-lime',
        assignees: [
          { initials: 'MR', bg: 'bg-toxic-lime' },
          { initials: 'SK', bg: 'bg-riot-pink' },
        ],
      },
      {
        title: 'Reconcile weekly shipment tracker',
        tag: 'Ops',
        tagBg: 'bg-riot-pink',
        due: '7 Dec',
        priority: 'bg-voltage-cyan',
        assignees: [{ initials: 'SK', bg: 'bg-sticker-khaki' }],
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    count: 2,
    colBg: 'bg-paper-cream',
    dotBg: 'bg-toxic-lime',
    cards: [
      {
        title: 'Confirm annual contract with Malabar Roasters',
        tag: 'Sales',
        tagBg: 'bg-voltage-cyan',
        due: '3 Dec',
        priority: 'bg-toxic-lime',
        assignees: [
          { initials: 'AM', bg: 'bg-toxic-lime' },
          { initials: 'MR', bg: 'bg-riot-pink' },
        ],
      },
      {
        title: 'Export monthly customer summary report',
        tag: 'Reporting',
        tagBg: 'bg-sticker-khaki',
        due: '2 Dec',
        priority: 'bg-toxic-lime',
        assignees: [{ initials: 'SK', bg: 'bg-voltage-cyan' }],
      },
    ],
  },
]

export default function TasksMock({ className = '' }) {
  return (
    <MockupFrame
      activeNav="Tasks"
      ariaLabel="FlowDesk kanban tasks board preview with To do, In progress, and Done columns, priority indicators, due dates, and assignees using sample data"
      className={className}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-static-black">Tasks Board</h3>
          <p className="text-xs text-hairline-smoke">Sprint · Week of 4 Dec · 8 active items</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-card-white px-3.5 py-1.5 text-xs font-medium text-static-black">
            <Filter className="h-3.5 w-3.5" />
            <span>My tasks</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[16px] border border-static-black bg-toxic-lime px-3.5 py-1.5 text-xs font-bold text-static-black">
            <Plus className="h-3.5 w-3.5" />
            <span>Add task</span>
          </div>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="mt-5 grid grid-cols-3 gap-4">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            className={`flex flex-col rounded-[16px] border border-static-black p-3.5 ${col.colBg}`}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full border border-static-black ${col.dotBg}`} />
                <span className="text-sm font-bold text-static-black">{col.title}</span>
              </div>
              <span className="rounded-[16px] border border-static-black bg-card-white px-2.5 py-0.5 text-xs font-bold text-static-black">
                {col.count}
              </span>
            </div>

            <div className="space-y-3">
              {col.cards.map((card) =>
                card.dragging ? (
                  <div key={card.title} className="relative -rotate-2">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[16px] border border-static-black bg-static-black"
                    />
                    <div className="relative rounded-[16px] border border-static-black bg-riot-pink p-3.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`rounded-[16px] border border-static-black px-2.5 py-0.5 text-[11px] font-bold text-static-black ${card.tagBg}`}
                        >
                          {card.tag}
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full border border-static-black ${card.priority}`}
                        />
                      </div>

                      <div className="mt-2.5 text-xs leading-snug font-bold text-static-black">
                        {card.title}
                      </div>

                      <div className="mt-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-static-black">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{card.due}</span>
                        </div>
                        <div className="flex -space-x-1.5">
                          {card.assignees.map((a) => (
                            <span
                              key={a.initials}
                              className={`flex h-6 w-6 items-center justify-center rounded-full border border-static-black text-[10px] font-bold text-static-black ${a.bg}`}
                            >
                              {a.initials}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    key={card.title}
                    className="rounded-[16px] border border-static-black bg-card-white p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`rounded-[16px] border border-static-black px-2.5 py-0.5 text-[11px] font-bold text-static-black ${card.tagBg}`}
                      >
                        {card.tag}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full border border-static-black ${card.priority}`}
                      />
                    </div>

                    <div className="mt-2.5 text-xs leading-snug font-bold text-static-black">
                      {card.title}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-hairline-smoke">
                        <Calendar className="h-3.5 w-3.5 text-static-black" />
                        <span>{card.due}</span>
                      </div>
                      <div className="flex -space-x-1.5">
                        {card.assignees.map((a) => (
                          <span
                            key={a.initials}
                            className={`flex h-6 w-6 items-center justify-center rounded-full border border-static-black text-[10px] font-bold text-static-black ${a.bg}`}
                          >
                            {a.initials}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </MockupFrame>
  )
}
