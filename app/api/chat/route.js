export async function POST(request) {
  try {
    const body = await request.text();
    if (body.length > 100000) return Response.json({ detail: "Request too large." }, { status: 413 });
    const backend = process.env.FASTAPI_BACKEND_URL;
    if (!backend) return Response.json({ detail: "Chat is not configured." }, { status: 503 });
    const response = await fetch(`${backend.replace(/\/$/, "")}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": process.env.FASTAPI_API_KEY || "" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(90000),
    });
    return new Response(response.body, { status: response.status, headers: { "Content-Type": response.headers.get("Content-Type") || "application/json", "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ detail: "The assistant is temporarily unavailable. Please try again." }, { status: 503 });
  }
}
