import { personalInfo, socialLinks } from "@/lib/constants"
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaCalendarAlt } from "react-icons/fa"
import Iridescence from "@/components/Iridescence"

const socialIcons: Record<string, React.ReactNode> = {
  GitHub: <FaGithub className="w-4 h-4" />,
  LinkedIn: <FaLinkedin className="w-4 h-4" />,
  Twitter: <FaTwitter className="w-4 h-4" />,
  Email: <FaEnvelope className="w-4 h-4" />,
}

export default function PreFooter() {
  return (
    <section className="relative bg-neutral-950 py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0">
        <Iridescence color={[0.4, 0.5, 1.0]} speed={1.5} amplitude={0.3} mouseReact={false} />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 backdrop-blur-sm text-white p-6 sm:p-8">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_20%_-20%,rgba(255,255,255,0.07),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_80%_120%,rgba(255,255,255,0.06),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.15]" />
          </div>

          <div className="relative">
            <h2 className="text-[14vw] sm:text-[10vw] lg:text-[7vw] leading-[0.9] font-semibold tracking-tight">
              Let&apos;s build{" "}
              <span className="text-white/70">together.</span>
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:divide-x md:divide-white/10">
              <div>
                <p className="text-sm text-white/70">Email</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="mt-2 inline-flex items-center gap-3 text-xl sm:text-2xl font-medium tracking-tight"
                >
                  <FaEnvelope className="w-5 h-5" />
                  <span className="break-all">{personalInfo.email}</span>
                </a>
              </div>
              <div className="md:pl-8">
                <p className="text-sm text-white/70">Schedule</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-tight text-gray-900 bg-white hover:bg-white/90 border border-white/10 mt-2"
                >
                  <FaCalendarAlt className="w-4 h-4" />
                  <span>Send a message</span>
                </a>
              </div>
              <div className="md:pl-8">
                <p className="text-sm text-white/70">Social</p>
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
              &copy; {new Date().getFullYear()} {personalInfo.name} — Available for freelance &amp; contracts
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
