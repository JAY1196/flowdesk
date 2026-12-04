import {
  BarChart3,
  Bell,
  CheckSquare,
  LayoutDashboard,
  Search,
  Users,
  UsersRound,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const DESIGN_WIDTH = 1100
const OFFSET_PX = 8

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Customers', icon: Users },
  { label: 'Tasks', icon: CheckSquare },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Team', icon: UsersRound },
]

export default function MockupFrame({ activeNav = 'Dashboard', ariaLabel, className = '', children }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const [metrics, setMetrics] = useState({ scale: 1, height: 680 + OFFSET_PX, scaledWidth: DESIGN_WIDTH })

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const update = () => {
      const availableWidth = outer.clientWidth - OFFSET_PX
      if (availableWidth <= 0) return
      const scale = availableWidth / DESIGN_WIDTH
      const innerHeight = inner.offsetHeight || 680
      setMetrics({
        scale,
        scaledWidth: availableWidth,
        height: Math.ceil(innerHeight * scale) + OFFSET_PX,
      })
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(outer)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={outerRef}
      role="img"
      aria-label={ariaLabel}
      className={`relative w-full text-left ${className}`}
      style={{ height: `${metrics.height}px` }}
    >
      {/* Offset duplicate frame for peeled-sticker depth */}
      <div
        aria-hidden="true"
        className="absolute rounded-[16px] border border-static-black bg-static-black"
        style={{
          top: `${OFFSET_PX}px`,
          left: `${OFFSET_PX}px`,
          width: `${metrics.scaledWidth}px`,
          height: `${metrics.height - OFFSET_PX}px`,
        }}
      />

      {/* Main app window */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-[16px] border border-static-black bg-card-white"
        style={{
          width: `${metrics.scaledWidth}px`,
          height: `${metrics.height - OFFSET_PX}px`,
        }}
      >
        <div
          ref={innerRef}
          className="select-none bg-card-white text-static-black tabular-nums"
          style={{
            width: `${DESIGN_WIDTH}px`,
            transform: `scale(${metrics.scale})`,
            transformOrigin: 'top left',
          }}
        >
          {/* Slim window bar */}
          <div className="flex items-center justify-between border-b border-static-black bg-paper-cream px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-static-black bg-riot-pink" />
              <span className="h-3 w-3 rounded-full border border-static-black bg-toxic-lime" />
              <span className="h-3 w-3 rounded-full border border-static-black bg-voltage-cyan" />
              <span className="ml-3 text-xs font-medium text-hairline-smoke">app.flowdesk.demo</span>
            </div>
            <span className="rounded-[16px] border border-static-black bg-sticker-khaki px-3 py-0.5 text-xs font-bold text-static-black">
              Sample data
            </span>
          </div>

          {/* App shell */}
          <div className="flex min-h-[640px]">
            {/* Left sidebar */}
            <aside className="flex w-52 shrink-0 flex-col justify-between border-r border-static-black bg-paper-cream p-4">
              <div>
                <div className="mb-6 flex items-center gap-2.5 px-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-static-black bg-toxic-lime text-xs font-black text-static-black">
                    F
                  </span>
                  <span className="text-sm font-bold tracking-tight text-static-black">FlowDesk</span>
                </div>

                <div className="space-y-1.5">
                  {NAV_ITEMS.map(({ label, icon: Icon }) => {
                    const isActive = label === activeNav
                    return (
                      <div
                        key={label}
                        className={`flex items-center gap-2.5 rounded-[12px] border px-3 py-2 text-xs ${
                          isActive
                            ? 'border-static-black bg-toxic-lime font-bold text-static-black'
                            : 'border-transparent font-medium text-static-black'
                        }`}
                      >
                        <Icon size={16} strokeWidth={2} className="shrink-0 text-static-black" />
                        <span>{label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-[16px] border border-static-black bg-sticker-khaki p-3">
                <div className="text-xs font-bold text-static-black">Kiran Studio</div>
                <div className="mt-0.5 text-xs text-static-black/80">Business · 8 members</div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full border border-static-black bg-card-white">
                  <div className="h-full w-3/4 border-r border-static-black bg-voltage-cyan" />
                </div>
              </div>
            </aside>

            {/* Main workspace */}
            <div className="flex flex-1 flex-col bg-card-white">
              {/* Top header */}
              <div className="flex items-center justify-between border-b border-static-black px-6 py-3">
                <div className="flex w-[288px] items-center gap-[8px] rounded-[16px] border border-static-black bg-paper-cream px-[14px] py-[6px] text-xs text-hairline-smoke">
                  <Search size={15} strokeWidth={2} className="shrink-0 text-static-black" />
                  <span>Search customers, tasks, notes…</span>
                </div>

                <div className="flex items-center gap-[12px]">
                  <div className="relative flex h-[36px] w-[36px] items-center justify-center rounded-[12px] border border-static-black bg-card-white text-static-black">
                    <Bell size={18} strokeWidth={1.75} className="text-static-black" />
                    <span className="absolute -top-[3px] -right-[3px] h-[10px] w-[10px] rounded-full border border-static-black bg-riot-pink" />
                  </div>
                  <div className="flex items-center gap-[8px] rounded-[16px] border border-static-black bg-card-white py-[4px] pr-[12px] pl-[4px]">
                    <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full border border-static-black bg-voltage-cyan text-[11px] font-bold text-static-black">
                      AM
                    </span>
                    <span className="text-xs font-bold text-static-black">Aarav M.</span>
                  </div>
                </div>
              </div>

              {/* View body */}
              <div className="flex-1 p-6">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
