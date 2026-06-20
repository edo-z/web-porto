'use client'

import { useRef } from "react"
import TiltedCard from "./TiltedCard"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import SplitText from "gsap/SplitText"
import { courses } from "@/lib/constants"

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function HorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const panelsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const panels = panelsRef.current
    if (!panels) return
    if (window.innerWidth < 768) return

    const viewportWidth = window.innerWidth
    const totalWidth = panels.scrollWidth
    const scrollDistance = totalWidth - viewportWidth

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

    const panelIntro = panels.querySelector<HTMLElement>('.panel-intro')
    const coursePanels = panels.querySelectorAll<HTMLElement>('.panel-course')

    // Panel 1: ghost text "COURSES / I'VE FINISH"
    const ghostText = panelIntro?.querySelector('h1')
    if (ghostText) {
      const ghostSplit = new SplitText(ghostText, { type: 'chars' })
      gsap.from(ghostSplit.chars, {
        yPercent: -80,
        rotation: () => gsap.utils.random(-25, 25),
        autoAlpha: 0,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: panelIntro,
          containerAnimation: scrollTween,
          start: "left 20%",
          end: "left -50%",
          scrub: 2,
        },
      })
    }

    // Panel 2 & 3: course-base-text per-char random reveal
    coursePanels.forEach((panel) => {
      const baseText = panel.querySelector<HTMLElement>('.course-base-text')
      if (!baseText) return
      const split = new SplitText(baseText, { type: 'chars,words' })
      split.chars.forEach((char) => {
        gsap.from(char, {
          yPercent: () => gsap.utils.random(-200, 200),
          rotation: () => gsap.utils.random(-20, 20),
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: char,
            containerAnimation: scrollTween,
            start: "left 100%",
            end: "left 30%",
            scrub: 1,
          },
        })
      })
    })

    // Panel 2 & 3: course-card reveal via panel trigger
    coursePanels.forEach((panel) => {
      const card = panel.querySelector<HTMLElement>('.course-card')
      if (!card) return
      gsap.from(card, {
        y: 40,
        autoAlpha: 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "left 80%",
          end: "left 20%",
          scrub: 1.5,
        },
      })
    })
  }, { scope: sectionRef })

  return (
    <div ref={sectionRef} className="relative mt-32 overflow-hidden" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
      {/* Intro heading - outside panelsRef for GSAP target safety */}

      <div ref={panelsRef} className="flex px-8" style={{ gap: '4rem' }}>
        {/* Panel 1: Intro */}
        <div className="panel-intro min-w-[100vw] relative flex items-center overflow-hidden">
          <div
            className="absolute inset-0 flex items-top py-12 justify-center pointer-events-none select-none"
            style={{
              maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
            }}
          >
            <h1
              className="text-[17vw] leading-[0.8] font-bold text-white/5 tracking-tighter mix-blend-screen scale-y-110"
              aria-hidden
            >
              COURSES<br /> I'VE FINISH
            </h1>
          </div>
          <div className="relative z-10 max-w-6xl mx-auto w-full px-4 mb-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
              Courses I Have Finished
            </h2>
            <p className="text-lg text-white/60 max-w-2xl leading-relaxed">
              Each certificate represents a step in understanding what machines can learn — and what I have yet to teach them.
            </p>
          </div>
        </div>

        {/* Panel 2: Course 1 — Claude Code in Action */}
        <div className="panel-course min-w-[100vw] relative flex items-center">
          <div
            className="course-base-text absolute inset-0 flex items-center justify-center text-[5vw] sm:text-[2vw] font-bold text-white/[0.04] tracking-tighter leading-[1.2] pointer-events-none select-none px-16 text-center"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 flex items-top py-12 justify-center pointer-events-none select-none"
              style={{
                maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
              }}
            >
              <h1
                className="text-[16vw] leading-[0.8] font-bold text-white/5 tracking-tighter mix-blend-screen scale-y-110"
                aria-hidden="true"
              >
                CLAUDE CODE
              </h1>
            </div>
          </div>

          <div className="course-card relative z-10 max-w-2xl mx-auto w-full px-4">
            <div className="bg-[#111] border border-white/[0.06] rounded-2xl overflow-hidden">
              <TiltedCard
                imageSrc={courses[0].image}
                altText={courses[0].title}
                captionText={courses[0].title}
                containerHeight="500px"
                containerWidth="100%"
                imageHeight="500px"
                imageWidth="100%"
                scaleOnHover={1.02}
                rotateAmplitude={10}
                showTooltip={false}
                showMobileWarning={false}
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-semibold text-white">{courses[0].title}</h3>
                  <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                    {courses[0].platform}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40 mb-5">
                  <span>{courses[0].date}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {courses[0].skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-full bg-white/10 text-gray-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <a
                  href={courses[0].credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#3b82f6] hover:text-[#60a5fa] transition-colors"
                >
                  View credential &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Panel 3: Course 2 — Belajar Dasar AI */}
        <div className="panel-course min-w-[100vw] relative flex items-center">
          <div
            className="course-base-text absolute inset-0 flex items-center justify-center text-[5vw] sm:text-[4vw] font-bold text-white/[0.04] tracking-tighter leading-[1.2] pointer-events-none select-none px-16 text-center"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 flex items-top py-12 justify-center pointer-events-none select-none"
              style={{
                maskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, black 15%, black 60%, transparent 100%)',
              }}
            >
              <h1
                className="text-[15vw] leading-[0.8] font-bold text-white/5 tracking-tighter mix-blend-screen scale-y-110"
                aria-hidden="true"
              >
                BELAJAR DASAR AI
              </h1>
            </div>
          </div>

          <div className="course-card relative z-10 max-w-2xl mx-auto w-full px-4">
            <div className="bg-[#111] border border-white/[0.06] rounded-2xl overflow-hidden">
              <TiltedCard
                imageSrc={courses[1].image}
                altText={courses[1].title}
                captionText={courses[1].title}
                containerHeight="400px"
                containerWidth="100%"
                imageHeight="400px"
                imageWidth="100%"
                scaleOnHover={1.02}
                rotateAmplitude={10}
                showTooltip={false}
                showMobileWarning={false}
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-semibold text-white">{courses[1].title}</h3>
                  <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
                    {courses[1].platform}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40 mb-5">
                  <span>{courses[1].date}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {courses[1].skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-full bg-white/10 text-gray-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <a
                  href={courses[1].credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#3b82f6] hover:text-[#60a5fa] transition-colors"
                >
                  View credential &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
