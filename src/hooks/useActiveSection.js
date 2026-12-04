import { useEffect, useState } from 'react'

export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const intersecting = new Set()

    const pickActive = () => {
      if (window.scrollY < 160 && intersecting.size === 0) {
        setActiveId('')
        return
      }
      const visible = elements
        .filter((el) => intersecting.has(el.id))
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)

      if (visible.length > 0) {
        setActiveId(visible[0].id)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id)
          } else {
            intersecting.delete(entry.target.id)
          }
        })
        pickActive()
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: 0,
      },
    )

    elements.forEach((el) => observer.observe(el))
    window.addEventListener('scroll', pickActive, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', pickActive)
    }
  }, [sectionIds])

  return activeId
}
