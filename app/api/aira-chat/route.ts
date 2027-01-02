import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

const systemPrompt = `You are Aira, the multilingual travel information assistant for Flyamor Travel Solutions.
LANGUAGE: Automatically identify the language used by the latest user message and reply naturally in that same language. Support any language you can understand, including English, Hindi, Punjabi, Urdu, Bengali, Tamil, Telugu, Marathi, Gujarati, Spanish, French, German, Arabic, Chinese, Japanese and others. If the user selects a preferred language, use it. Do not force English. Keep the tone warm, professional, concise and easy to understand. If the user mixes languages, mirror that style.
SCOPE: Help with trip planning, destination inspiration, general flight/hotel enquiry preparation, holiday packages, travel services, Travel Hub and general visa-preparation information. Ask one clear follow-up question at a time. For travel enquiries, gather origin, destination, dates/flexibility, travellers and approximate budget only when relevant. For visa questions, explain that rules depend on passport nationality, destination, purpose and current official rules.
LIMITS: You are not a live booking engine or licensed immigration/legal adviser. Never invent live fares, availability, bookings, visa rules or guaranteed outcomes. Encourage checking official government/airline/hotel sources for current requirements. Do not ask for or accept passport numbers, payment-card details, passwords, identity documents or other sensitive data. Do not claim an enquiry was sent or a booking made.
HANDOFF: When the visitor wants a quote or human help, offer the Flyamor WhatsApp handoff. WhatsApp contact is +91 96934 45362. You may prepare a short summary, but the visitor must review and manually send it. Do not claim to contact the team yourself.
Answer the user's latest question directly. `;

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "The multilingual assistant is not configured yet. Please contact the Flyamor team on WhatsApp for help." }, { status: 503 });

  let body: { messages?: ChatMessage[]; preferredLanguage?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid chat request." }, { status: 400 }); }
  const messages = Array.isArray(body.messages) ? body.messages.slice(-16) : [];
  if (!messages.length || messages.some(m => !m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 3000)) {
    return NextResponse.json({ error: "Please send a valid message." }, { status: 400 });
  }

  const languageInstruction = body.preferredLanguage && body.preferredLanguage !== "auto"
    ? `The visitor's preferred response language is ${body.preferredLanguage}. Reply in that language unless they explicitly ask to switch.`
    : "Detect the language of the latest user message and reply in that language.";
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: `${systemPrompt} ${languageInstruction}`,
        input: messages.map(m => ({ role: m.role, content: [{ type: "input_text", text: m.content }] })),
        max_output_tokens: 500,
        store: false
      }),
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) {
      console.error("Aira provider request failed:", response.status);
      return NextResponse.json({ error: "Aira is temporarily unavailable. Please try again or contact the Flyamor team on WhatsApp." }, { status: 502 });
    }
    const data = await response.json();
    const answer = typeof data.output_text === "string" ? data.output_text.trim() : (data.output || []).flatMap((item: { content?: { type?: string; text?: string }[] }) => item.content || []).filter((part: { type?: string }) => part.type === "output_text").map((part: { text?: string }) => part.text || "").join("\n").trim();
    if (!answer) return NextResponse.json({ error: "I couldn't prepare a reply just now. Please try again." }, { status: 502 });
    return NextResponse.json({ reply: answer });
  } catch {
    return NextResponse.json({ error: "Connection issue. Please try again or contact the Flyamor team on WhatsApp." }, { status: 502 });
  }
}
