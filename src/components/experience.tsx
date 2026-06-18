'use client'

import { experience } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-32 px-6" aria-label="Experience">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
          {t('experience.label')}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-16">
          {t('experience.heading')}
        </h2>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/5 md:-translate-x-px" aria-hidden="true" />

          <div className="space-y-16">
            {experience.map((item, i) => (
              <div key={i} className="relative grid md:grid-cols-2 gap-4 md:gap-12">
                <div className={`${i % 2 === 0 ? "md:text-right" : "md:order-2"}`}>
                  <span className="text-xs text-[#3b82f6] font-mono tracking-wide">
                    {item.period}
                  </span>
                </div>

                <div className={`relative ${i % 2 === 0 ? "md:order-2" : ""}`}>
                  <div className={`absolute top-1 w-2.5 h-2.5 rounded-full bg-[#3b82f6] border-2 border-[#0a0a0a] ${
                    i % 2 === 0 ? "md:-left-[53px]" : "md:-left-[53px]"
                  } max-md:hidden`} aria-hidden="true" />

                  <h3 className="text-lg font-semibold text-[#f5f0e8]">
                    {item.role}
                  </h3>
                  <p className="text-sm text-[#3b82f6]/70 mb-3">
                    {item.company}
                  </p>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {t(`experience.${i}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
