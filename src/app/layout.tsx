import type { Metadata, Viewport } from "next"
import { Fraunces, Outfit, Geist } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import { LanguageProvider } from "@/contexts/LanguageContext"


const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
})

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
})

export const metadata: Metadata = {
  title: "Ewaldo Zenobia — AIoT Electrical Engineer & Creative Developer",
  description:
    "Personal portfolio of Ewaldo Zenobia — an AIoT electrical engineer crafting elegant, performant digital experiences.",
  openGraph: {
    title: "Ewaldo Zenobia — Portfolio",
    description:
      "AIoT electrical engineer crafting elegant, performant digital experiences.",
    url: "https://its.aldozeno.my.id",
    siteName: "Ewaldo Zenobia",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(fraunces.variable, outfit.variable, "font-sans", geist.variable)}
    >
      <body className="font-sans bg-[#0a0a0a] text-[#f5f0e8] antialiased">
        <LanguageProvider>
          <a
            href="#main"
            className="fixed -top-full left-4 z-[100] rounded-b-md bg-[#3b82f6] px-4 py-2 text-sm font-medium text-[#0a0a0a] transition-all focus-visible:top-0"
          >
            Skip to content
          </a>
          {children}
        </LanguageProvider>

      </body>
    </html>
  )
}
