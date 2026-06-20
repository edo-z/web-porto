'use client'

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import dynamic from "next/dynamic"
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaCalendarAlt } from "react-icons/fa"
import { personalInfo, socialLinks } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"

const Iridescence = dynamic(() => import("@/components/Iridescence"), { ssr: false })

gsap.registerPlugin(ScrollTrigger)

const currentYear = new Date().getFullYear()

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <FaGithub className="w-4 h-4" />,
  LinkedIn: <FaLinkedin className="w-4 h-4" />,
  Twitter: <FaTwitter className="w-4 h-4" />,
  Email: <FaEnvelope className="w-4 h-4" />,
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: footerRef.current,
      start: "top bottom",
      toggleActions: "play pause resume reset",
      onEnter: (self) => {
        const v = Math.abs(self.getVelocity())
        const variation = v / 10000
        gsap.from(".reveal-item", {
          duration: 2,
          ease: `elastic.out(${1 + variation}, ${1 - variation})`,
          stagger: 0.15,
          overwrite: true,
        })
      },
    })
  }, { scope: footerRef })

  return (
    <footer ref={footerRef} className="relative overflow-hidden text-white border-t border-white/5">
      <div className="absolute inset-0">
        <Iridescence color={[0.4, 0.5, 1.0]} speed={1.5} amplitude={0.3} mouseReact={false} />
      </div>

      <section id="contact" className="relative z-10 mx-auto max-w-8xl px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 backdrop-blur-sm text-white p-6 sm:p-8 reveal-item">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_-20%,rgba(255,255,255,0.07),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_80%_120%,rgba(255,255,255,0.06),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.15]" />
          </div>

          <div className="relative">
            <h2 className="text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.9] font-semibold tracking-tight">
              {t('footer.heading.part1')}{" "}
              <span className="text-white/70">{t('footer.heading.part2')}</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:divide-x md:divide-white/10">
              <div>
                <p className="text-sm text-white/70">{t('footer.email')}</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="mt-2 inline-flex items-center gap-3 text-xl sm:text-2xl font-medium tracking-tight"
                >
                  <FaEnvelope className="w-5 h-5" />
                  <span className="break-all">{personalInfo.email}</span>
                </a>
              </div>
              <div className="md:text-center">
                <p className="text-sm text-white/70">{t('footer.schedule')}</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-tight text-gray-900 bg-white hover:bg-white/90 border border-white/10 mt-2"
                >
                  <FaCalendarAlt className="w-4 h-4" />
                  <span>{t('footer.cta')}</span>
                </a>
              </div>
              <div className="md:pl-8">
                <p className="text-sm text-white/70">{t('footer.social')}</p>
                <div className="flex flex-wrap gap-3 mt-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white text-gray-900 border border-white/10 hover:bg-white/90"
                      target={link.label !== "Email" ? "_blank" : undefined}
                      rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                      aria-label={link.label !== "Email" ? `${link.label} profile` : "Send email"}
                    >
                      {socialIcons[link.label]}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-[11px] text-white/60">
              {t('footer.copyright').replace('{year}', String(currentYear)).replace('{name}', personalInfo.name)}
            </p>
          </div>
        </div>
      </section>

      <div
        className="text-center w-full px-4 pb-20 pt-16"
        style={{
          maskImage: "linear-gradient(180deg, transparent 0%, black 20%, black 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 20%, black 55%, transparent 100%)",
        }}
      >
        <h1
          className="reveal-item text-[22vw] leading-[0.7] select-none font-bold text-[#ffffff] tracking-tighter mix-blend-screen scale-y-110"
        >
          EWALDO<br />  ZENOBIA
        </h1>
      </div>
    </footer>
  )
}
