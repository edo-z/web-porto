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

  return new Response(backendRes.body, {
    headers: { "Content-Type": "text/event-stream" },
  })
}
