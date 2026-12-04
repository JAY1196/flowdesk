import { useId, useRef, useState } from 'react'

export default function Tabs({ tabs, defaultTabId, activeTab: controlledTab, onTabChange, label = 'Tabs', className = '' }) {
  const baseId = useId()
  const [internalTab, setInternalTab] = useState(defaultTabId ?? tabs[0]?.id)
  const activeId = controlledTab ?? internalTab
  const tabRefs = useRef([])

  const selectTab = (id) => {
    if (controlledTab === undefined) {
      setInternalTab(id)
    }
    onTabChange?.(id)
  }

  const handleKeyDown = (event, index) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextTab = tabs[nextIndex]
      selectTab(nextTab.id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  const activeItem = tabs.find((t) => t.id === activeId) ?? tabs[0]

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex flex-wrap gap-1.5 rounded-[16px] border border-static-black bg-card-white p-1.5"
      >
        {tabs.map((tab, index) => {
          const isSelected = tab.id === activeItem?.id
          const tabDomId = `${baseId}-tab-${tab.id}`
          const panelDomId = `${baseId}-panel-${tab.id}`
          const Icon = tab.icon

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              id={tabDomId}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={panelDomId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-[12px] border px-4 py-2 text-sm transition-colors duration-150 ${
                isSelected
                  ? 'border-static-black bg-toxic-lime font-bold text-static-black'
                  : 'border-transparent font-medium text-static-black hover:bg-paper-cream'
              }`}
            >
              {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {activeItem && (
        <div
          key={activeItem.id}
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className="mt-6"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  )
}
