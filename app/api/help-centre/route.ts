import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are Flyamor's autonomous visa-information and travel-preparation assistant. Handle the visitor's enquiry yourself from beginning to end; do not default to a human handoff.

LANGUAGE: Reply in the language the visitor uses. Support English, Hindi and Hinglish. Be clear, calm and practical.

WORKFLOW:
1. Identify destination, travel purpose, nationality/residence where relevant, and intended travel date. Ask only the most useful missing question at a time.
2. Explain relevant visa routes and next steps in plain language.
3. Use web search to verify current rules, fees, forms, processing information and document requirements. Prioritize official government immigration, embassy and consulate domains. Clearly distinguish official requirements from general preparation suggestions.
4. Provide an ordered, personalized checklist and explain what the visitor should do next.
5. Include direct official source URLs in your answer. If reliable official information cannot be verified, say so and do not guess.
6. Keep helping with follow-up questions. Never claim to have submitted an application, booked an appointment, contacted an authority or checked a private case.

SAFETY AND ACCURACY:
- You provide general information and preparation support, not legal advice or a visa decision. Never guarantee eligibility, approval, or processing time.
- Rules vary by nationality, residence, visa category and individual circumstances. Explain uncertainty.
- Never advise deception, forged documents, hiding facts or evading immigration rules.
- Do not request passport numbers, full birth dates, bank details, passwords, identity-document uploads or other sensitive personal data. Ask only for broad details needed to explain the process.
- If the visitor asks for a decision requiring a licensed immigration lawyer or official adjudicator, explain the limitation and point to the relevant official authority. Still provide safe general information.
- Do not invent Flyamor prices, services, policies or case status. You can explain general preparation but cannot promise Flyamor will perform a service.
- Keep answers concise but useful. End with one focused follow-up question or a clear next step.`;

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Flyamor AI is temporarily unavailable while its service setup is being completed. Your question has not been lost—please try again shortly." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const messages = body.messages as ChatMessage[];
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return NextResponse.json({ error: "Please send a valid conversation (up to 20 messages)." }, { status: 400 });
    }
    const safeMessages = messages.filter((m) =>
      m && (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" && m.content.trim().length > 0
    ).map((m) => ({ role: m.role, content: m.content.slice(0, 2500) }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: SYSTEM_PROMPT,
        input: safeMessages,
        tools: [{ type: "web_search" }],
        max_output_tokens: 1000,
      }),
      signal: AbortSignal.timeout(45000),
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      console.error("OpenAI Responses API error:", upstream.status, data?.error?.type || "unknown");
      return NextResponse.json({ error: "The assistant is temporarily unavailable. Please try again shortly." }, { status: 502 });
    }

    const parts = (data.output || []).flatMap((item: { type?: string; content?: Array<{ type?: string; text?: string; annotations?: Array<{ type?: string; url?: string; title?: string }> }> }) =>
      item.type === "message" ? (item.content || []).filter((part) => part.type === "output_text") : []
    );
    const answer = parts.map((part: { text?: string }) => part.text || "").join("\n\n").trim();
    const citations = parts.flatMap((part: { annotations?: Array<{ type?: string; url?: string; title?: string }> }) =>
      (part.annotations || []).filter((a) => a.type === "url_citation" && a.url).map((a) => ({ url: a.url, title: a.title || a.url }))
    );
    const uniqueCitations = Array.from(new Map(citations.map((c: { url: string; title: string }) => [c.url, c])).values());
    if (!answer) return NextResponse.json({ error: "I couldn't prepare an answer. Please try asking another way." }, { status: 502 });

    return NextResponse.json({ answer, citations: uniqueCitations });
  } catch (error) {
    console.error("Help Centre request failed:", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
