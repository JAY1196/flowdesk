import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Logo from '../components/Logo'
import useActiveSection from '../hooks/useActiveSection'

const NAV_LINKS = [
  { label: 'Product', id: 'product', href: '#product' },
  { label: 'Features', id: 'features', href: '#features' },
  { label: 'Solutions', id: 'solutions', href: '#solutions' },
  { label: 'Pricing', id: 'pricing', href: '#pricing' },
  { label: 'Resources', id: 'resources', href: '#resources' },
]

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Navbar({ onOpenSignup }) {
  const activeSection = useActiveSection(['solutions', 'features', 'product', 'pricing', 'resources'])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const hamburgerRef = useRef(null)
  const drawerRef = useRef(null)
  const toastTimerRef = useRef(null)
  const skipReturnFocusRef = useRef(false)

  const triggerLoginToast = () => {
    setShowToast(true)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false)
    }, 2600)
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const triggerEl = hamburgerRef.current
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const drawer = drawerRef.current
    const focusFirst = () => {
      if (!drawer) return
      const focusables = drawer.querySelectorAll(FOCUSABLE_SELECTOR)
      if (focusables.length > 0) focusables[0].focus()
    }
    const raf = requestAnimationFrame(focusFirst)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        return
      }
      if (event.key === 'Tab' && drawer) {
        const focusables = Array.from(drawer.querySelectorAll(FOCUSABLE_SELECTOR))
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
      if (!skipReturnFocusRef.current) {
        triggerEl?.focus()
      }
      skipReturnFocusRef.current = false
    }
  }, [mobileOpen])

  return (
    <>
      <header className="fixed top-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-[960px] -translate-x-1/2">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-3 rounded-[16px] border border-static-black bg-card-white px-4 py-2.5 sm:px-5"
        >
          <a href="#top" className="shrink-0 rounded-[12px]" aria-label="FlowDesk home">
            <Logo size={28} />
          </a>

          {/* Center links (desktop) */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`inline-block rounded-[16px] border px-3 py-1.5 text-sm transition-colors duration-150 ${
                      isActive
                        ? 'border-static-black bg-toxic-lime font-bold text-static-black'
                        : 'border-transparent font-medium text-static-black hover:border-static-black hover:bg-paper-cream'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right actions (desktop) */}
          <div className="hidden items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" onClick={triggerLoginToast}>
              Login
            </Button>
            <Button variant="primary" size="sm" onClick={() => onOpenSignup?.()}>
              Get Started
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-[12px] border border-static-black bg-card-white text-static-black transition-colors hover:bg-toxic-lime lg:hidden"
          >
            <Menu className="h-[20px] w-[20px]" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Login demo toast */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-[16px] border border-static-black bg-sticker-khaki px-4 py-2 text-sm font-bold text-static-black"
        >
          Demo only — no accounts
        </div>
      )}

      {/* Full-screen mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-card-white p-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <a
              href="#top"
              onClick={() => setMobileOpen(false)}
              aria-label="FlowDesk home"
            >
              <Logo size={30} />
            </a>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[12px] border border-static-black bg-card-white text-static-black hover:bg-paper-cream"
            >
              <X className="h-[20px] w-[20px]" aria-hidden="true" />
            </button>
          </div>

          <ul className="my-auto flex flex-col gap-4 py-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`fd-heading inline-block rounded-[16px] border px-4 py-2 uppercase transition-colors ${
                      isActive
                        ? 'border-static-black bg-toxic-lime text-static-black'
                        : 'border-transparent text-static-black hover:border-static-black hover:bg-paper-cream'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex flex-col gap-3 border-t border-static-black/15 pt-5">
            <Button
              variant="secondary"
              size="lg"
              className="w-full"
              onClick={() => {
                setMobileOpen(false)
                triggerLoginToast()
              }}
            >
              Login
            </Button>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                skipReturnFocusRef.current = true
                setMobileOpen(false)
                onOpenSignup?.()
              }}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
