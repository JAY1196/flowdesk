import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-md' }) {
  const titleId = useId()
  const panelRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = panelRef.current
    const focusFirst = () => {
      if (!panel) return
      const focusables = panel.querySelectorAll(FOCUSABLE_SELECTOR)
      if (focusables.length > 0) {
        focusables[0].focus()
      } else {
        panel.focus()
      }
    }

    const raf = requestAnimationFrame(focusFirst)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && panel) {
        const focusables = Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR))
        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      if (previousFocusRef.current instanceof HTMLElement && previousFocusRef.current.isConnected) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-[16px] pr-[24px] pb-[24px]"
      role="presentation"
    >
      <div
        className="fixed inset-0 bg-static-black/60"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className={`relative z-10 w-full ${maxWidth}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-[8px] translate-y-[8px] rounded-[24px] border border-static-black bg-static-black"
        />
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          className="relative max-h-[calc(100dvh-2.5rem)] overflow-y-auto rounded-[24px] border border-static-black bg-card-white p-[24px] text-static-black"
        >
          <div className="flex items-start justify-between gap-[16px]">
            <div>
              <h2 id={titleId} className="text-xl font-bold text-static-black">
                {title}
              </h2>
              {subtitle && <p className="mt-[4px] text-sm text-hairline-smoke">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-static-black bg-card-white text-static-black transition-colors hover:bg-paper-cream"
            >
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-[20px]">{children}</div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
