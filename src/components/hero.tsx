'use client'

import dynamic from "next/dynamic"
import { personalInfo } from "@/lib/constants"
import { useLanguage } from "@/contexts/LanguageContext"

const Iridescence = dynamic(() => import("./Iridescence"), { ssr: false })

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex flex-col items-center justify-center px-6 pb-24 overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0 pointer-events-none">
        <Iridescence color={[0.4, 0.5, 1.0]} speed={1.5} amplitude={0.3} mouseReact={true} />
      </div>

      <div
        className="text-center w-full px-4 pb-3 pt-16"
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
      <section className="relative z-10 mx-auto max-w-8xl px-4 sm:px-6 pt-16 sm:pt-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 backdrop-blur-sm text-white p-6 sm:p-8 reveal-item">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_-20%,rgba(255,255,255,0.07),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_80%_120%,rgba(255,255,255,0.06),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.15]" />
          </div>

          <div className="relative">
            <h2 className="text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.9] font-semibold tracking-tight">
              AIoT Electrical {" "}
              <span className="text-white/70">Engineer</span>
            </h2>

            <p className="mt-6 text-center text-[18px] text-white/60">
              The more scared an idea is to us, the more strongly we will defend it againts critics, and the harder it becomes to grow. <br />
              <cite className="block mt-2 not-italic text-white/40 text-[15px]">
                — James Clear, Atomic Habits
              </cite>
            </p>
          </div>
        </div>
      </section>
    </section>
  )
}
