'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import FlowingMenu from '@/components/FlowingMenu'
import { projects } from '@/lib/constants'
import { useLanguage } from '@/contexts/LanguageContext'
import Iridescence from '@/components/Iridescence'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const categories = [
  { key: 'current' as const, label: 'Current Project' },
  { key: 'ai-ml' as const, label: 'Project AI / ML' },
  { key: 'iot' as const, label: 'Project IoT' },
  { key: 'plc' as const, label: 'Project PLC' },
]

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

function reduceMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const projectsByCategory = projects.reduce((map, p) => {
  const list = map.get(p.category) ?? []
  list.push(p)
  return map.set(p.category, list)
}, new Map<string, typeof projects>())

const projectIndexMap = new Map(projects.map((p, i) => [p.title, i] as const))

const menuItems = categories.map((cat) => {
  const first = projects.find((p) => p.category === cat.key)
  return { link: '#projects', text: cat.label, image: first?.image ?? '' }
})

export default function Projects() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState<typeof categories[0] | null>(null)
  const [exiting, setExiting] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const openModal = useCallback((text: string, triggerEl: HTMLElement) => {
    const cat = categories.find((c) => c.label === text)
    if (!cat) return
    triggerRef.current = triggerEl
    setExiting(false)
    setActiveCategory(cat)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeModal = useCallback(() => {
    setExiting(true)
  }, [])

  const handleItemClick = useCallback((text: string, el: HTMLElement) => {
    openModal(text, el)
  }, [openModal])

  const catProjects = activeCategory
    ? (projectsByCategory.get(activeCategory.key) ?? [])
    : []

  useGSAP(() => {
      gsap.from('.flowing-item', {
        y: 60,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, { scope: sectionRef })

  useGSAP(() => {
    if (!activeCategory || !modalRef.current) return
    const reduced = reduceMotion()

    if (exiting) {
      if (reduced) {
        setActiveCategory(null)
        setExiting(false)
        document.body.style.overflow = ''
        return
      }

      const cardsChildren = cardsRef.current ? [...cardsRef.current.children] : []
      const exitTl = gsap.timeline({
        onComplete: () => {
          setActiveCategory(null)
          setExiting(false)
          document.body.style.overflow = ''
          triggerRef.current?.focus()
          triggerRef.current = null
        },
      })

      exitTl.to(cardsChildren, {
        autoAlpha: 0,
        y: -15,
        duration: 0.15,
        ease: 'power2.in',
        stagger: 0.02,
      })

      exitTl.to(panelRef.current, {
        scale: 0.95,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power2.in',
      })
    } else {
      const backdrop = modalRef.current.querySelector('[data-backdrop]')
      const cardsChildren = cardsRef.current ? [...cardsRef.current.children] : []

      gsap.set(cardsChildren, { autoAlpha: 0, y: reduced ? 0 : 30 })
      if (backdrop) gsap.set(backdrop, { autoAlpha: 0 })
      if (panelRef.current) gsap.set(panelRef.current, { autoAlpha: 0, scale: reduced ? 1 : 0.92, y: reduced ? 0 : 20 })

      const enterTl = gsap.timeline()

      enterTl.to(backdrop, {
        autoAlpha: 1,
        duration: reduced ? 0.15 : 0.3,
        ease: 'power2.out',
      })

      enterTl.to(panelRef.current, {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: reduced ? 0.15 : 0.35,
        ease: 'power3.out',
      }, '-=0.15')

      enterTl.to(cardsChildren, {
        autoAlpha: 1,
        y: 0,
        stagger: reduced ? 0 : 0.06,
        duration: reduced ? 0.1 : 0.4,
        ease: 'power2.out',
      }, '-=0.1')

      if (cardsChildren.length > 0) {
        enterTl.call(() => {
          const focusable = (cardsChildren[0] as HTMLElement).querySelector<HTMLElement>(FOCUSABLE)
          focusable?.focus()
        })
      } else {
        enterTl.call(() => {
          const focusable = modalRef.current?.querySelector<HTMLElement>(FOCUSABLE)
          focusable?.focus()
        })
      }
    }
  }, { dependencies: [activeCategory, exiting], scope: modalRef })

  useEffect(() => () => { document.body.style.overflow = '' }, [])

  useEffect(() => {
    if (!activeCategory || !modalRef.current) return

    const modal = modalRef.current
    const focusableEls = modal.querySelectorAll<HTMLElement>(FOCUSABLE)
    const firstFocusable = focusableEls[0]
    const lastFocusable = focusableEls[focusableEls.length - 1]

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal()
        return
      }
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault()
            lastFocusable?.focus()
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault()
            firstFocusable?.focus()
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeCategory, closeModal])

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeModal()
    }
  }

  return (
    <section id="projects" ref={sectionRef} className="relative py-32 px-6 bg-[#0d0d0d] overflow-hidden" aria-label="Projects">
      <div className="absolute inset-0 pointer-events-none">
        <Iridescence color={[0.4, 0.5, 1.0]} speed={1.5} amplitude={0.3} mouseReact={false} />
      </div>
      <div
        className="absolute inset-0 flex items-top py-12 justify-center pointer-events-none select-none"
        style={{
          maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
        }}
      >
        <h1
          className="text-[21vw] leading-[1.1] font-bold text-white-600 tracking-tighter mix-blend-screen scale-y-110 opacity-[1]"
          aria-hidden
        >
          PROJECTS
        </h1>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="rounded-3xl overflow-hidden border border-white/10 bg-neutral-950/80 backdrop-blur-sm">
          <FlowingMenu
            items={menuItems}
            bgColor="transparent"
            textColor="#fff"
            marqueeBgColor="#3b82f6"
            marqueeTextColor="#fff"
            borderColor="rgba(255,255,255,0.06)"
            onItemClick={handleItemClick}
          />
        </div>
      </div>

      {(activeCategory || exiting) && createPortal(
        <div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-[100]"
        >
          <div
            data-backdrop
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleBackdropClick}
          />

          <div className="absolute inset-0 flex items-start sm:items-center justify-center p-4 pt-20 sm:p-6 overflow-y-auto">
            <div
              ref={panelRef}
              className="relative w-full max-w-5xl max-h-[80vh] sm:max-h-[85vh] bg-[#0d0d0d] rounded-2xl border border-white/[0.06] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 sm:px-8 py-4 sm:py-5 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/[0.06]">
                <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeCategory?.label ?? ''}
                </h2>
                <button
                  onClick={closeModal}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-200 text-white/80 hover:text-white shrink-0"
                  aria-label="Close modal"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div ref={cardsRef} className="grid md:grid-cols-2 gap-6">
                  {catProjects.map((project) => {
                    const i = projectIndexMap.get(project.title) ?? -1
                    const isSingle = catProjects.length === 1

                    return (
                      <article
                        key={project.title}
                        className="project-card relative overflow-hidden rounded-2xl group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        style={{ gridColumn: isSingle ? '1 / -1' : 'auto', minHeight: isSingle ? '420px' : '300px' }}
                        onPointerMove={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect()
                          e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
                          e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
                        }}
                        onPointerEnter={(e) => {
                          e.currentTarget.style.setProperty('--spot-opacity', '1')
                        }}
                        onPointerLeave={(e) => {
                          e.currentTarget.style.setProperty('--spot-opacity', '0')
                        }}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80 group-hover:from-black/30 group-hover:via-black/50 group-hover:to-black/90 transition-all duration-300" />
                        <div
                          className="absolute inset-0 pointer-events-none transition-opacity duration-500 z-10"
                          style={{
                            opacity: 'var(--spot-opacity, 0)',
                            background: 'radial-gradient(500px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(59,130,246,0.1), transparent 50%)',
                          }}
                        />

                        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="max-w-sm leading-tight md:text-4xl lg:text-5xl text-3xl text-white tracking-tight group-hover:text-indigo-100 transition-colors duration-300">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-medium text-white group-hover:bg-white/20 transition-all duration-300 shrink-0">
                              {project.year} · {project.tier === 'recent' ? 'Latest' : project.tier === 'best' ? 'Featured' : project.tech[0]}
                              {project.tier === 'recent' && (
                                <div className="h-2 w-2 rounded-full bg-emerald-400 group-hover:bg-emerald-300 transition-colors duration-300" />
                              )}
                            </div>
                          </div>

                          <div className="flex items-end justify-between gap-4">
                            <div className="max-w-lg">
                              <p className="max-w-md text-white/80 text-base md:text-lg font-light group-hover:text-white/90 transition-colors duration-300">
                                {t(`projects.${i}.description`)}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-4">
                                {project.tech.map((tech) => (
                                  <span
                                    key={tech}
                                    className="text-base text-white/60 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1 group-hover:bg-white/20 transition-all duration-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <a href={project.url} className="shrink-0">
                              <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 backdrop-blur-md hover:bg-white hover:scale-110 transition-all duration-200 shadow-lg">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-900">
                                  <path d="M7 7h10v10" />
                                  <path d="M7 17 17 7" />
                                </svg>
                              </button>
                            </a>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  )
}
