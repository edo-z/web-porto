'use client'

import dynamic from "next/dynamic"
import { personalInfo, skills } from "@/lib/constants"
import TiltedCard from "./TiltedCard"
import type { LogoItem } from "./LogoLoop"
import { FaCode, FaReact, FaNodeJs, FaPython, FaPalette, FaDatabase, FaDocker, FaProjectDiagram, FaCog } from "react-icons/fa"
import { useLanguage } from "@/contexts/LanguageContext"
import HorizontalScroll from "./HorizontalScroll"

const LightRays = dynamic(() => import("./LightRays"), { ssr: false })
const LogoLoop = dynamic(() => import("./LogoLoop"), { ssr: false })

const levelColors: Record<string, string> = {
  expert: "bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/20",
  advanced: "bg-white/5 text-white/70 border-white/10",
  intermediate: "bg-white/5 text-white/60 border-white/10",
}

const iconStyle = "text-3xl"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FaCode, FaReact, FaNodeJs, FaPython, FaPalette, FaDatabase, FaDocker, FaProjectDiagram, FaCog,
}

const skillLogoItems: LogoItem[] = skills.map((skill) => {
  const Icon = iconMap[skill.icon]
  return {
    node: (
      <span className={`flex items-center justify-center w-16 h-16 rounded-full border cursor-default ${levelColors[skill.level]}`}>
        {Icon ? <Icon className={iconStyle} /> : null}
      </span>
    ),
    title: skill.name,
  }
})

export default function About() {
  const { t, ta } = useLanguage()
  const bio = ta('about.bio')

  return (
    <section id="about" className="relative overflow-hidden py-32 px-6" aria-label="About me">
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#3b82f6"
          raysSpeed={0.5}
          lightSpread={2}
          rayLength={3}
          pulsating={false}
          fadeDistance={0.5}
          saturation={0.3}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0.1}
        />
      </div>
      <div className="relative z-120 mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.3em] uppercase text-[#3b82f6] mb-4 font-medium">
          {t('about.label')}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#f5f0e8] mb-16">
          {t('about.heading')}
        </h2>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6 items-start">
          <div className="flex justify-center md:justify-start">
            <TiltedCard
              imageSrc="/images/profile.jpg"
              altText={t('alt.profile')}
              containerHeight="400px"
              containerWidth="300px"
              imageHeight="400px"
              imageWidth="300px"
              scaleOnHover={1.05}
              rotateAmplitude={12}
              showMobileWarning={false}
              showTooltip={false}
            />
          </div>

          <div className="space-y-4 text-justify">
            {bio.map((paragraph, i) => (
              <p key={i} className="text-white/70 leading-relaxed text-base">
                {paragraph}
              </p>
            ))}
            <p className="text-white/50 text-sm">
              {t('about.location').replace('{location}', personalInfo.location)}
            </p>
          </div>
        </div>
      </div>

      <HorizontalScroll />
    </section>
  )
}
