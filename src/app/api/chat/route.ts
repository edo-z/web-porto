function sanitizeSSEStream(stream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const isDev = process.env.NODE_ENV === "development"
  const decoder = new TextDecoder()
  const encoder = new TextEncoder()
  let buffer = ""

  return new ReadableStream({
    async start(controller) {
      const reader = stream.getReader()
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split("\n")
          buffer = lines.pop() ?? ""

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6))
                if (data.error && !isDev) {
                  const code = data.error.match(/\d{3}/)?.[0] ?? "500"
                  data.error = `Error ${code}`
                }
              } catch {
                // passthrough — not valid JSON
              }
            }
            controller.enqueue(encoder.encode(line + "\n"))
          }
        }
        if (buffer) controller.enqueue(encoder.encode(buffer))
      } finally {
        reader.releaseLock()
      }
      controller.close()
    },
  })
}

export async function POST(req: Request) {
  const { query } = await req.json()

  if (!query || typeof query !== "string") {
    return Response.json({ error: "query is required" }, { status: 400 })
  }

  const clientIp = req.headers.get("x-forwarded-for") ?? "unknown"

  let backendRes: Response
  try {
    backendRes = await fetch(
      `${process.env.RAG_API_URL}/api/portfolio/chat/stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.RAG_API_KEY!,
          "x-forwarded-for": clientIp,
        },
        body: JSON.stringify({ query }),
        signal: AbortSignal.timeout(300000),
      },
    )
  } catch {
    return Response.json(
      { error: "Backend timeout or unavailable" },
      { status: 504 },
    )
  }

  if (!backendRes.ok) {
    return Response.json(
      { error: "Backend request failed" },
      { status: backendRes.status },
    )
  }

  if (!backendRes.body) {
    return Response.json(
      { error: "Backend unavailable" },
      { status: 502 },
    )
  }

  return new Response(sanitizeSSEStream(backendRes.body), {
    headers: { "Content-Type": "text/event-stream" },
  })
}
