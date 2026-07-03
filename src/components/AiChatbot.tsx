'use client'

import { useState, useRef, useEffect, useCallback } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { FaBrain, FaPaperPlane, FaTimes, FaUser } from "react-icons/fa"
import { IoSparkles } from "react-icons/io5"

interface ParsedSections {
  Reasoning?: string
  Jawaban?: string
  Keyakinan?: string
  Sumber?: string
  Catatan?: string
  timestamp?: string
}

interface Message {
  role: "user" | "assistant"
  content: string
  meta?: {
    n_chunks: number
    sources: string[]
    timeTaken?: number
  }
  parsed?: ParsedSections
}

function parseRAGAnswer(raw: string): ParsedSections {
  const result: ParsedSections = {}
  const tsMatch = raw.match(/---\s*\n?\*\*?Dijawab pada:\s*(.+?)\*\*?\s*$/)
  if (tsMatch) {
    result.timestamp = tsMatch[1].trim()
    raw = raw.substring(0, raw.indexOf(tsMatch[0])).trim()
  }
  const parts = raw.split(/^##\s+(.+)$/m).filter(Boolean)
  for (let i = 0; i < parts.length; i += 2) {
    const heading = parts[i]?.trim()
    const body = (parts[i + 1] || "").trim()
    if (heading === "Reasoning") result.Reasoning = body
    else if (heading === "Jawaban") result.Jawaban = body
    else if (heading === "Tingkat Keyakinan") result.Keyakinan = body
    else if (heading === "Sumber") result.Sumber = body
    else if (heading === "Catatan") result.Catatan = body
  }
  return result
}

function BotFormattedText({ text }: { text: string }) {
  const formatted = text
    .replace(/```([\s\S]*?)```/g, "<pre>$1</pre>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/`(.*?)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br/>")
  return <span className="bot-text" dangerouslySetInnerHTML={{ __html: formatted }} />
}

function confidenceStyle(level?: string) {
  if (!level) return { bg: "bg-neutral-100", text: "text-neutral-500", dot: "bg-neutral-400" }
  const l = level.toLowerCase()
  if (l.includes("tinggi")) return { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" }
  if (l.includes("sedang")) return { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" }
  if (l.includes("rendah")) return { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" }
  return { bg: "bg-neutral-100", text: "text-neutral-500", dot: "bg-neutral-400" }
}

function fmtTime(ms: number): string {
  const sec = ms / 1000
  if (sec >= 60) return (sec / 60).toFixed(1) + "m"
  return sec.toFixed(1) + "s"
}

const LOADING_TEXTS = [
  { en: "Searching knowledge base...", id: "Mencari di knowledge base..." },
  { en: "Analyzing your question...", id: "Menganalisis pertanyaan..." },
  { en: "Retrieving relevant documents...", id: "Mengambil dokumen relevan..." },
  { en: "Formulating response...", id: "Menyusun jawaban..." },
  { en: "Checking sources...", id: "Memeriksa sumber..." },
  { en: "Finalizing answer...", id: "Menyelesaikan jawaban..." },
]

interface AiChatbotProps {
  onClose: () => void
}

export default function AiChatbot({ onClose }: AiChatbotProps) {
  const { lang, t } = useLanguage()
  const isID = lang === "id"

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [visible, setVisible] = useState(false)
  const [expandedReasoning, setExpandedReasoning] = useState<Record<number, boolean>>({})

  const [loadingTextIndex, setLoadingTextIndex] = useState(0)

  const [elapsed, setElapsed] = useState(0)
  const [responseTimes, setResponseTimes] = useState<number[]>([])
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(0)

  const [textIndex, setTextIndex] = useState(0)
  const [textVisible, setTextVisible] = useState(true)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const estimatedMs = responseTimes.length > 0
    ? responseTimes.slice(-5).reduce((a, b) => a + b, 0) / responseTimes.slice(-5).length
    : null

  useEffect(() => {
    setVisible(true)
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  const cycleText = useCallback(() => {
    setTextVisible(false)
    setTimeout(() => {
      setTextIndex((prev) => (prev + 1) % 8)
      setTextVisible(true)
    }, 500)
  }, [])

  useEffect(() => {
    const interval = setInterval(cycleText, 5000)
    return () => clearInterval(interval)
  }, [cycleText])

  useEffect(() => {
    if (!loading) {
      cancelAnimationFrame(rafRef.current)
      return
    }
    const tick = () => {
      setElapsed(Date.now() - startRef.current)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [loading])

  useEffect(() => {
    if (!loading) return
    const interval = setInterval(() => {
      setLoadingTextIndex((prev) => (prev + 1) % LOADING_TEXTS.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [loading])

  const parseSSE = useCallback(
    async (reader: ReadableStreamDefaultReader<Uint8Array>) => {
      const decoder = new TextDecoder()
      let buffer = ""
      let accumulated = ""
      let doneReceived = false
      let metaData = { n_chunks: 0, sources: [] as string[] }

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          try {
            const data = JSON.parse(line.slice(6))

            if (data.done) {
              doneReceived = true
              const timeTaken = (Date.now() - startRef.current) / 1000
              const parsed = parseRAGAnswer(accumulated)
              setResponseTimes((prev) => [...prev.slice(-4), timeTaken * 1000])
              setMessages((prev) => {
                const updated = [...prev]
                const last = updated[updated.length - 1]
                if (last?.role === "assistant") {
                  updated[updated.length - 1] = {
                    ...last,
                    content: accumulated,
                    parsed,
                    meta: { ...metaData, timeTaken },
                  }
                }
                return updated
              })
              continue
            }

            if (data.meta) {
              metaData = data.meta
              continue
            }

            if (data.error) {
              accumulated += `\n\n⚠️ **Kesalahan Server:** ${data.error}`
              setMessages((prev) => {
                const updated = [...prev]
                const last = updated[updated.length - 1]
                if (last?.role === "assistant") {
                  updated[updated.length - 1] = { ...last, content: accumulated }
                }
                return updated
              })
              continue
            }

            if (data.token !== undefined) {
              accumulated += data.token
              setMessages((prev) => {
                const updated = [...prev]
                const last = updated[updated.length - 1]
                if (last?.role === "assistant") {
                  updated[updated.length - 1] = { ...last, content: accumulated }
                }
                return updated
              })
            }
          } catch {
            // skip malformed JSON
          }
        }
      }

      if (!doneReceived && accumulated) {
        const timeTaken = (Date.now() - startRef.current) / 1000
        const parsed = parseRAGAnswer(accumulated)
        setResponseTimes((prev) => [...prev.slice(-4), timeTaken * 1000])
        setMessages((prev) => {
          const updated = [...prev]
          const last = updated[updated.length - 1]
          if (last?.role === "assistant") {
            updated[updated.length - 1] = {
              ...last,
              content: accumulated,
              parsed,
              meta: { ...metaData, timeTaken },
            }
          }
          return updated
        })
      }
    },
    [],
  )

  const handleSubmit = useCallback(
    async (e?: React.FormEvent) => {
      e?.preventDefault()
      const trimmed = input.trim()
      if (!trimmed || loading) return

      setInput("")
      setMessages((prev) => [...prev, { role: "user", content: trimmed }])
      setMessages((prev) => [...prev, { role: "assistant", content: "" }])
      startRef.current = Date.now()
      setElapsed(0)
      setLoading(true)

      const abortController = new AbortController()
      const timeoutId = setTimeout(() => abortController.abort(), 300000)

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: trimmed }),
          signal: abortController.signal,
        })

        if (!res.ok || !res.body) {
          const timeTaken = (Date.now() - startRef.current) / 1000
          const statusInfo = res.status + (res.statusText ? " " + res.statusText : "")
          const errMsg =
            res.status === 429
              ? "Rate limited. Please wait a moment and try again."
              : res.status === 524
                ? "Backend took too long (Cloudflare timeout). Please try again."
              : res.status === 504
                ? "Backend took too long. Please try again."
              : res.status === 503
                ? "Server is busy. Please try again."
                : "Error: " + statusInfo
          setResponseTimes((prev) => [...prev.slice(-4), timeTaken * 1000])
          setMessages((prev) => {
            const updated = [...prev]
            const last = updated[updated.length - 1]
            if (last?.role === "assistant") {
              updated[updated.length - 1] = {
                ...last,
                content: errMsg,
                meta: { n_chunks: 0, sources: [], timeTaken },
              }
            }
            return updated
          })
          return
        }

        const reader = res.body.getReader()
        await parseSSE(reader)
      } catch (err) {
        const timeTaken = (Date.now() - startRef.current) / 1000
        setResponseTimes((prev) => [...prev.slice(-4), timeTaken * 1000])
        setMessages((prev) => {
          const hasAssistant = prev[prev.length - 1]?.role === "assistant"
          const errMsg: Message = {
            role: "assistant",
            content: err instanceof DOMException && err.name === "AbortError"
              ? "Request timed out. Please try again."
              : "Network error. Please try again.",
            meta: { n_chunks: 0, sources: [], timeTaken },
          }
          if (hasAssistant) {
            const updated = [...prev]
            updated[updated.length - 1] = errMsg
            return updated
          }
          return [...prev, errMsg]
        })
      } finally {
        clearTimeout(timeoutId)
        setLoading(false)
      }
    },
    [input, loading, parseSSE],
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleClose = () => {
    setVisible(false)
    setTimeout(onClose, 200)
  }

  const toggleReasoning = (idx: number) => {
    setExpandedReasoning((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  const progress = estimatedMs ? Math.min(elapsed / estimatedMs, 1) : 0

  const emptyTexts = [
    t("chat.rotate.0"),
    t("chat.rotate.1"),
    t("chat.rotate.2"),
    t("chat.rotate.3"),
    t("chat.rotate.4"),
    t("chat.rotate.5"),
    t("chat.rotate.6"),
    t("chat.rotate.7"),
  ]

  const suggestions = [
    t("chat.suggest.0"),
    t("chat.suggest.1"),
    t("chat.suggest.2"),
    t("chat.suggest.3"),
  ]

  return (
    <>
      <style>{`
        @keyframes bounce-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.35; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        .dot-1 { animation: bounce-dot 1.4s infinite 0s; }
        .dot-2 { animation: bounce-dot 1.4s infinite 0.2s; }
        .dot-3 { animation: bounce-dot 1.4s infinite 0.4s; }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .msg-enter { animation: fade-up 0.3s ease-out both; }

        @keyframes text-in {
          from { opacity: 0; transform: translateY(6px); filter: blur(3px); }
          to   { opacity: 1; transform: translateY(0);  filter: blur(0); }
        }
        @keyframes text-out {
          from { opacity: 1; transform: translateY(0);  filter: blur(0); }
          to   { opacity: 0; transform: translateY(-6px); filter: blur(3px); }
        }
        .text-rotate-in  { animation: text-in  0.45s ease-out both; }
        .text-rotate-out { animation: text-out 0.45s ease-in  both; }

        @keyframes line-expand {
          0%   { width: 0; }
          50%  { width: 100%; }
          100% { width: 0; }
        }
        .rotating-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #a3a3a3, transparent);
          animation: line-expand 3.2s ease-in-out infinite;
        }

        .reasoning-body {
          max-height: 0; overflow: hidden; opacity: 0; padding: 0 12px;
          transition: max-height 0.25s ease, padding 0.25s ease, opacity 0.2s ease;
        }
        .reasoning-body.open {
          max-height: 300px; opacity: 1; padding: 6px 12px 10px;
        }

        .chat-scroll::-webkit-scrollbar { width: 4px; }
        .chat-scroll::-webkit-scrollbar-track { background: transparent; }
        .chat-scroll::-webkit-scrollbar-thumb { background: #e5e5e5; border-radius: 10px; }

        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .progress-over {
          background: linear-gradient(90deg, #f59e0b, #fbbf24, #f59e0b);
          background-size: 200% 100%;
          animation: shimmer 1.5s linear infinite;
        }

        .bot-text strong { font-weight: 600; color: #171717; }
        .bot-text code {
          background: #f5f5f5; border: 1px solid #e5e5e5;
          padding: 1px 5px; border-radius: 4px; font-size: 0.82em; color: #059669;
        }
        .bot-text pre {
          background: #fafafa; border: 1px solid #e5e5e5;
          padding: 10px 14px; border-radius: 8px; overflow-x: auto;
          margin: 6px 0; font-size: 0.82em; line-height: 1.6;
        }

        .loading-status-enter {
          animation: fade-up 0.35s ease-out both;
        }
      `}</style>

      <div
        className={`fixed inset-0 z-40 flex items-end justify-center pb-24 sm:items-center transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/30" onClick={handleClose} />
        <div
          className={`relative w-full max-w-xl mx-4 transition-all duration-200 ${
            visible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
          }`}
        >
          <div
            className="bg-white/80 backdrop-blur-md ring-1 ring-black/10 rounded-2xl shadow-lg flex flex-col overflow-hidden"
            style={{ height: "min(80vh, 700px)" }}
          >
            {/* ─── Header ─── */}
            <div className="flex items-start justify-between px-5 pt-4 pb-3 border-b border-black/5">
              <div className="min-w-0">
                <p className="text-neutral-900 font-medium tracking-tight text-sm">
                  {t("chat.title")}
                </p>
                <p className="text-neutral-500 text-[11px] mt-0.5 flex items-center gap-1">
                  <IoSparkles className="size-3 shrink-0" />
                  {t("chat.model")}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] text-neutral-400">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="h-3 w-3">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                  {t("chat.badge")}
                </span>
                <button
                  onClick={handleClose}
                  className="size-7 rounded-lg flex items-center justify-center text-neutral-400 hover:text-neutral-600 hover:bg-black/5 transition-colors"
                >
                  <FaTimes className="size-3.5" />
                </button>
              </div>
            </div>

            {/* ─── Chat Area ─── */}
            <div className="flex-1 overflow-y-auto chat-scroll px-5 py-4">
              <div className="flex flex-col gap-3">

                {/* ─── Empty State ─── */}
                {messages.length === 0 && !loading && (
                  <div className="flex flex-col items-center justify-center gap-5 pt-8 msg-enter">
                    <div className="size-11 rounded-xl flex items-center justify-center ring-1 ring-black/5 bg-neutral-50">
                      <FaBrain className="size-5 text-neutral-400" />
                    </div>

                    <div className="text-center">
                      <p className="text-neutral-900 font-medium text-sm">
                        {t("chat.empty.title")}
                      </p>
                      <p className="text-neutral-400 text-xs mt-1 max-w-xs">
                        {t("chat.empty.desc")}
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[10px] uppercase tracking-[0.18em] font-medium text-neutral-300">
                        {t("chat.ican")}
                      </span>
                      <div className="h-5 flex items-center justify-center overflow-hidden">
                        <span key={textIndex}
                          className={`text-xs font-medium text-neutral-700 whitespace-nowrap
                            ${textVisible ? "text-rotate-in" : "text-rotate-out"}`}>
                          {emptyTexts[textIndex]}
                        </span>
                      </div>
                      <div className="rotating-line" />
                    </div>

                    <div className="flex flex-wrap justify-center gap-1.5">
                      {suggestions.map((q, i) => (
                        <button key={i} onClick={() => { setInput(q); inputRef.current?.focus() }}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium text-neutral-500
                            ring-1 ring-black/5 bg-neutral-50 hover:bg-neutral-100 transition-colors cursor-pointer">
                          {q}
                        </button>
                      ))}
                    </div>

                    {estimatedMs && (
                      <span className="text-[10px] text-neutral-300">
                        {t("chat.avg")} {fmtTime(estimatedMs)} · {responseTimes.length} {t("chat.query")}
                      </span>
                    )}
                  </div>
                )}

                {/* ─── Messages ─── */}
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} msg-enter`}>
                    {msg.role === "user" ? (
                      <div className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-br-md text-sm leading-relaxed
                        bg-neutral-900 text-white font-medium">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="max-w-[92%] flex flex-col gap-1.5">
                        <div className="rounded-2xl rounded-bl-md overflow-hidden ring-1 ring-black/5 bg-white">
                          {msg.parsed?.Reasoning && (
                            <div className="border-b border-black/5">
                              <button onClick={() => toggleReasoning(i)}
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium
                                  text-neutral-400 hover:bg-neutral-50 transition-colors cursor-pointer">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                  fill="none" stroke="currentColor" strokeWidth="2.5"
                                  style={{ transform: expandedReasoning[i] ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
                                  className="h-3 w-3">
                                  <polyline points="9 18 15 12 9 6"/>
                                </svg>
                                Reasoning
                              </button>
                              <div className={`reasoning-body text-xs leading-relaxed text-neutral-500 bg-neutral-50/50 ${expandedReasoning[i] ? "open" : ""}`}>
                                {msg.parsed.Reasoning}
                              </div>
                            </div>
                          )}

                          <div className="px-3.5 py-3 text-[13px] leading-relaxed text-neutral-600">
                            {msg.parsed?.Jawaban
                              ? <BotFormattedText text={msg.parsed.Jawaban} />
                              : <BotFormattedText text={msg.content} />}
                          </div>

                          {msg.parsed?.Catatan && msg.parsed.Catatan.trim() !== "-" && (
                            <div className="mx-3.5 mb-3 px-3 py-2 rounded-lg text-xs leading-relaxed
                              bg-amber-50 ring-1 ring-amber-200/50 text-amber-700">
                              <span className="font-semibold">{t("chat.note")}: </span>
                              {msg.parsed.Catatan}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 px-0.5">
                          {msg.parsed?.Keyakinan && (() => {
                            const c = confidenceStyle(msg.parsed.Keyakinan)
                            return (
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${c.bg} ${c.text}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                                {msg.parsed.Keyakinan}
                              </span>
                            )
                          })()}

                          {msg.meta && msg.meta.n_chunks > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px]
                              bg-neutral-100 text-neutral-500">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                              </svg>
                              {msg.meta.n_chunks} {t("chat.chunk")}
                            </span>
                          )}

                          {msg.meta?.timeTaken !== undefined && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px]
                              font-mono tabular-nums bg-neutral-100 text-neutral-500">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3">
                                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                              </svg>
                              {fmtTime(msg.meta.timeTaken * 1000)}
                            </span>
                          )}

                          {msg.meta?.sources?.map((src, si) => (
                            <span key={`ms-${si}`}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px]
                                bg-neutral-50 text-neutral-400 ring-1 ring-black/5 cursor-default
                                hover:bg-neutral-100 transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5" className="h-2.5 w-2.5">
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                              </svg>
                              {src}
                            </span>
                          ))}

                          {msg.parsed?.Sumber && (
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px]
                                bg-neutral-50 text-neutral-400 ring-1 ring-black/5 cursor-default
                                hover:bg-neutral-100 transition-colors max-w-[180px]">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor" strokeWidth="2.5" className="h-2.5 w-2.5 shrink-0">
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                              </svg>
                              <span className="truncate">{msg.parsed.Sumber}</span>
                            </span>
                          )}

                          {msg.parsed?.timestamp && (
                            <span className="text-[10px] text-neutral-300 ml-auto">
                              {msg.parsed.timestamp}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* ─── Loading Indicator ─── */}
                {loading && (
                  <div className="flex justify-start msg-enter">
                    <div className="flex flex-col gap-1.5">
                      <div className="px-4 py-3 rounded-2xl rounded-bl-md ring-1 ring-black/5 bg-white
                        flex items-center gap-3">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dot-1" />
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dot-2" />
                          <span className="w-1.5 h-1.5 rounded-full bg-neutral-300 dot-3" />
                        </div>
                        <span className="text-[11px] font-mono tabular-nums text-neutral-400">
                          {fmtTime(elapsed)}
                          {estimatedMs && <span className="text-neutral-300"> / ~{fmtTime(estimatedMs)}</span>}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 px-0.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-0.5 rounded-full bg-neutral-100 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-200 ${progress >= 1 ? "progress-over" : "bg-neutral-900"}`}
                              style={{ width: `${Math.min(progress * 100, 100)}%` }}
                            />
                          </div>
                          {progress >= 1 && (
                            <span className="text-[9px] text-amber-500 whitespace-nowrap">{t("chat.over")}</span>
                          )}
                        </div>

                        <div className="h-5 flex items-center overflow-hidden loading-status-enter">
                          <span key={loadingTextIndex} className="text-[11px] text-neutral-500 loading-text">
                            {LOADING_TEXTS[loadingTextIndex][isID ? "id" : "en"]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* ─── Input Footer ─── */}
            <div className="px-5 pt-3 pb-4 border-t border-black/5">
              <form onSubmit={handleSubmit}>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                      className="h-4 w-4 text-neutral-400 absolute left-3 top-3 pointer-events-none">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder={t("chat.placeholder")}
                      rows={1}
                      disabled={loading}
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl ring-1 ring-black/10
                        focus:ring-2 focus:ring-neutral-900 outline-none bg-white
                        placeholder:text-neutral-400 resize-none text-neutral-900 disabled:opacity-50"
                      style={{ maxHeight: 100 }}
                      onInput={(e) => {
                        const el = e.currentTarget
                        el.style.height = "auto"
                        el.style.height = Math.min(el.scrollHeight, 100) + "px"
                      }}
                    />
                  </div>
                  <button type="submit" disabled={loading || !input.trim()}
                    className="rounded-xl bg-neutral-900 text-white px-4 py-2.5 text-sm font-medium
                      hover:bg-neutral-800 transition-colors
                      disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0">
                    <FaPaperPlane className="size-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
