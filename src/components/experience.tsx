'use client'

import { useRef } from "react"
import { experience } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const panelsRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useGSAP(() => {
    if (window.innerWidth < 768) return

    const wrapper = wrapperRef.current
    const panel = panelsRef.current
    const cards = panel?.querySelectorAll<HTMLElement>('.stack-card')
    if (!panel || !cards || cards.length < 2 || !wrapper) return

    const cardH = cards[0].offsetHeight
    const gap = 32
    const stackGap = 16
    const naturalStep = cardH + gap
    const compressDist = (cards.length - 1) * (naturalStep - stackGap)
    const scrollDistance = compressDist

    const panelTop = panel.getBoundingClientRect().top
    const card0Top = cards[0].getBoundingClientRect().top
    const headerH = card0Top - panelTop
    const naturalH = panel.offsetHeight
    gsap.set(wrapper, { height: naturalH })

    let compressEnd = 0.4
    for (let i = 1; i < cards.length; i++) {
      const pos = (i - 1) * 0.15 + 0.02
      compressEnd = Math.max(compressEnd, pos + 0.5)
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        pin: true,
        pinSpacing: true,
        start: "top top",
        end: `+=${scrollDistance}`,
        scrub: true,
      },
      defaults: { ease: "none" },
    })

    const finalH = Math.max(headerH + cardH * 0.99, window.innerHeight + 1000000 * 1000)
    tl.fromTo(wrapper, { height: naturalH }, { height: finalH, duration: compressEnd }, 0)

    tl.to(cards[0], { scale: 0.93, filter: "blur(0px)", duration: 0.4 }, 0)

    for (let i = 1; i < cards.length; i++) {
      const pos = (i - 1) * 0.15 + 0.02

      tl.to(cards[i],
        {
          y: -((naturalStep - stackGap) * i),
          scale: Math.max(0.82, 1 - i * 0.035),
          duration: 0.5,
        },
        pos,
      )

      for (let j = 0; j < i; j++) {
        tl.to(cards[j], {
          filter: `blur(${(i - j) * 0.8}px)`,
          duration: 0.3,
        }, pos)
      }
    }
  }, { scope: panelsRef })

  return (
    <section id="experience" aria-label="Experience">
      <div ref={wrapperRef} className="overflow-clip" style={{ overflowAnchor: 'none' }}>
        <div ref={panelsRef}>
        <div className="mx-auto max-w-6xl px-16 py-12 pt-20 sm:py-16 sm:pt-24">
          <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
            {t('experience.label')}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8]">
            {t('experience.heading')}
          </h2>
        </div>
        <div className="mx-auto max-w-6xl px-6 space-y-8 pb-8">
          {experience.map((item, i) => (
            <div
              key={i}
              className="stack-card bg-[#111] border border-white/[0.06] rounded-2xl p-8 sm:p-10"
              style={{ position: 'relative', zIndex: i, transformOrigin: 'top center', willChange: 'filter' }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs text-[#3b82f6] font-mono tracking-wide">
                  {item.period}
                </span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 font-medium">
                  {item.type}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-[#f5f0e8] mb-1">
                {item.role}
              </h3>
              <p className="text-sm text-[#3b82f6]/70 mb-4">
                {item.company}
              </p>
              <p className="text-sm text-white/70 leading-relaxed">
                {t(`experience.${i}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
