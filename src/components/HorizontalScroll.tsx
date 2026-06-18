'use client'

import { useRef } from "react"
import Image from "next/image"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import SplitText from "gsap/SplitText"
import { skills, achievements } from "@/lib/constants"
import CountUp from "./CountUp"
import { useLanguage } from "@/contexts/LanguageContext"
import MagicBento from "./MagicBento"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const panelsRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useGSAP(() => {
    const panels = panelsRef.current
    if (!panels) return
    if (window.innerWidth < 768) return

    const viewportWidth = window.innerWidth
    const totalWidth = panels.scrollWidth
    const scrollDistance = totalWidth - viewportWidth

    const textEl = panels.querySelector<HTMLElement>('.hscroll-text')
    let split: SplitText | null = null
    if (textEl) {
      split = new SplitText(textEl, { type: 'chars,words' })
    }

    const scrollTween = gsap.to(panels, {
      x: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        start: "center center",
        end: `+=${scrollDistance}`,
        scrub: 1.5,
      },
    })

    if (split) {
      split.chars.forEach((char) => {
        gsap.from(char, {
          yPercent: "random(-200, 200)",
          rotation: "random(-220, 220)",
          opacity: 0,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: char,
            containerAnimation: scrollTween,
            start: "left 80%",
            end: "left 1800%",
            scrub: 2,
          },
        })
      })
    }
  }, { scope: sectionRef })

  return (
    <div ref={sectionRef} className="relative mt-32 overflow-hidden" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
      {/* Decorative horizontal text overlay */}
        
      <div ref={panelsRef} className="flex px-8" style={{ gap: '4rem' }}>
        <p
          className="hscroll-text absolute left-0 w-full text-[14vw] font-bold text-white/5 tracking-tighter whitespace-nowrap pointer-events-none select-none"
          style={{ wordSpacing: '2em' }}
          aria-hidden="false"
        >
          /PROJECTS              /SKILLS    /ACHIEVEMENTS
        </p>
        {/* Panel 1: Recent Project */}
        <div className="min-w-[100vw]">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
              {t('about.currentProjects')}
            </p>
            <MagicBento
              enableTilt
              enableMagnetism
              clickEffect
              particleCount={8}
              enableBorderGlow
              enableStars={false}
              cards={[
                {
                  color: '#120F17',
                  label: 'ARCHITECTURE',
                  gridSpan: '1 / -1',
                  customContent: (
                    <div className="flex flex-col gap-3 flex-1">
                      <span className="text-base text-white/70 font-light">{t('about.project.architecture')}</span>
                      <div className="relative flex-1 w-full rounded-xl overflow-hidden" style={{ minHeight: '380px' }}>
                        <Image
                          src="/images/arsitektur.jpg"
                          alt="A-SCADA Architecture Diagram"
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                    </div>
                  ),
                },
                {
                  color: '#120F17',
                  label: 'TECH STACK',
                  gridSpan: '1 / -1',
                  customContent: (
                    <div className="flex flex-col gap-4 flex-1">
                      <span className="text-base text-white/70 font-light">{t('about.project.techStack')}</span>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {t('about.project.description')}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['PyMuPDF', 'Pinecone', 'LangChain', 'OpenRouter', 'BGE-Reranker', 'Sentence-Transformers'].map(t => (
                          <span key={t} className="px-2.5 py-1 text-xs rounded-full bg-white/10 text-gray-300 border border-white/5">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto flex gap-6 text-xs text-gray-500 border-t border-white/10 pt-3">
                        <span className="font-mono">787 LOC</span>
                        <span className="font-mono text-gray-600">|</span>
                        <span className="font-mono">50K Corpus</span>
                        <span className="font-mono text-gray-600">|</span>
                        <span className="font-mono">2 Phases</span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>

        {/* Panel 2: Skill Proficiency */}
        <div className="min-w-[100vw]">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
              {t('about.skills.proficiency')}
            </p>
            <div className="grid grid-cols-2 gap-x-12 gap-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-white/80">{skill.name}</span>
                    <span className="text-xs text-white/50">
                      <CountUp to={skill.proficiency} duration={2} />%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#3b82f6] rounded-full" style={{ width: `${skill.proficiency}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 3: Achievements */}
        <div className="min-w-[100vw]">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
              {t('about.achievements')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.map((item) => (
                <div key={item.title} className="p-6 rounded-2xl border border-white/5 bg-[#111]">
                  <span className="text-2xl mb-3 block">&#127942;</span>
                  <h4 className="text-base font-semibold text-[#f5f0e8] mb-1">{item.title}</h4>
                  <p className="text-sm text-[#3b82f6]/70">{item.organization}</p>
                  <span className="text-xs text-white/30 font-mono">{item.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        
      </div>
    </div>
  )
}
