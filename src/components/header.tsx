'use client'

import { useMemo, useState } from "react"
import { navLinks } from "@/lib/constants"
import Dock from "./Dock"
import type { DockItemData } from "./Dock"
import { FaHome, FaUser, FaBriefcase, FaHistory, FaEnvelope, FaBrain } from "react-icons/fa"
import { IoLanguage } from "react-icons/io5"
import dynamic from "next/dynamic"

const AiChatbot = dynamic(() => import("./AiChatbot"), { ssr: false })
import { useLanguage } from "@/contexts/LanguageContext"
import type { Lang } from "@/lib/translations"

const iconMap: Record<string, React.ReactNode> = {
  "#hero": <FaHome size={18} />,
  "#about": <FaUser size={18} />,
  "#projects": <FaBriefcase size={18} />,
  "#experience": <FaHistory size={18} />,
  "#contact": <FaEnvelope size={18} />,
}

export default function Header() {
  const { lang, setLang, t } = useLanguage()
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  const toggleLang = () => {
    setLang(lang === 'en' ? 'id' : 'en')
  }

  const dockItems = useMemo<DockItemData[]>(() => [
    ...navLinks.map((link) => ({
      icon: iconMap[link.href] ?? null,
      label: t(`nav.${link.href.replace('#', '')}`),
      onClick: () => handleNavClick(link.href),
      className: "bg-white/10 border border-white/20",
    })),
    {
      icon: <FaBrain size={18} />,
      label: "AI Assistant",
      onClick: () => setIsChatOpen((v) => !v),
      className: "bg-white/10 border border-white/20",
    },
    {
      icon: (
        <span className="flex items-center gap-1">
          <IoLanguage size={16} />
          <span className="text-[10px] font-semibold">{lang.toUpperCase()}</span>
        </span>
      ),
      label: lang === 'en' ? 'Bahasa Indonesia' : 'English',
      onClick: toggleLang,
      className: "bg-white/10 border border-white/20",
    },
  ], [lang, t])

  return (
    <>
      {isChatOpen && <AiChatbot onClose={() => setIsChatOpen(false)} />}
      <div className="fixed bottom-0 inset-x-0 z-50 flex justify-center pointer-events-none">
        <div className="pointer-events-auto">
          <Dock
            items={dockItems}
            className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg"
          />
        </div>
      </div>
    </>
  )
}
