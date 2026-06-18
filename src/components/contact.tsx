'use client'

import { personalInfo, socialLinks } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-32 px-6 bg-[#0d0d0d]" aria-label="Contact">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
          {t('contact.label')}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-6">
          {t('contact.heading')}
        </h2>
        <p className="text-white/50 text-base mb-12 max-w-md mx-auto">
          {t('contact.description')}
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center gap-2 min-h-[48px] px-8 py-3 bg-[#3b82f6] text-[#0a0a0a] text-sm font-medium rounded-full hover:bg-[#60a5fa] focus-visible:outline-offset-2 transition-all duration-300 cursor-pointer mb-12"
        >
          {t('contact.cta')}
        </a>

        <div className="flex items-center justify-center gap-6 sm:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-sm text-white/50 hover:text-[#3b82f6] transition-colors duration-300 tracking-wide cursor-pointer rounded-md"
              target={link.label !== "Email" ? "_blank" : undefined}
              rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
              aria-label={link.label !== "Email" ? `${link.label} profile` : `Send email`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
