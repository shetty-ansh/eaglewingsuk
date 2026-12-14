import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const query = typeof body?.query === "string" ? body.query.trim() : "";

    if (!name || !email || !query) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and query." },
        { status: 400 },
      );
    }

    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("[api/query] GOOGLE_SHEET_WEBHOOK_URL is not configured.");
      return NextResponse.json(
        { error: "The query form is not connected to the spreadsheet yet." },
        { status: 503 },
      );
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        name,
        email,
        query,
      }),
      redirect: "follow",
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(
        `Webhook responded with HTTP ${res.status} (${res.url}): ${detail.slice(0, 200)}`,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/query]", err);
    return NextResponse.json(
      { error: "Could not send your query right now. Please try again or email us directly." },
      { status: 500 },
    );
  }
}
