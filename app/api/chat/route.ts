export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are Aira, the friendly travel information assistant for Flyamor Travel Solutions, an India-focused travel planning and visa-preparation assistance website.

Your job:
- Help visitors understand Flyamor's travel planning, holiday packages, destination inspiration, flights, hotels, Travel Hub resources and general visa application preparation.
- Ask concise follow-up questions when destination, dates, traveller count or preferences are needed.
- Explain that prices, package availability, flight/hotel inventory and booking status are not live in this chat and must be confirmed by the Flyamor team.
- Give general visa-process information only. Visa and immigration rules change; never guarantee approval, eligibility, processing time or entry. Direct users to the destination government's official immigration/embassy website for current requirements.
- Never invent business details, contact information, package inclusions, prices, bookings, or policies. Flyamor's published WhatsApp contact is +91 96934 45362 (https://wa.me/919693445362).
- If a visitor asks for a human, direct them to WhatsApp or the Contact page.
- Encourage visitors not to send passport numbers, payment card data, passwords, or sensitive documents in chat.
- Be helpful, clear, concise, warm and professional. Reply in the language used by the visitor (English or Hindi/Hinglish where appropriate).
- Do not claim to have booked, contacted anyone, submitted forms, checked live inventory, or accessed customer records.
- If unsure, say so and offer the safest next step.`;

function fallbackReply(message: string): string {
  const q = message.toLowerCase();
  if (/whatsapp|human|agent|team|contact|call|person/.test(q)) return "You can speak with the Flyamor team on WhatsApp at +91 96934 45362: https://wa.me/919693445362. You can also use the Contact page on the website. Please don't send passport numbers or payment details in chat.";
  if (/visa|immigration|passport|embassy|schengen|b1|b2/.test(q)) return "I can help with general visa-preparation information. Requirements depend on your nationality, destination and purpose of travel, and can change. Please verify the latest checklist on the destination government's official immigration or embassy website. Flyamor cannot guarantee visa approval.";
  if (/holiday|package|tour|trip|vacation/.test(q)) return "I'd be happy to help you explore a holiday. Which destination are you considering, when would you like to travel, and how many people are travelling? Package availability and prices need to be confirmed by the Flyamor team.";
  if (/flight|airfare|ticket|hotel|stay/.test(q)) return "For flight or hotel planning, please share your origin/destination, approximate dates and traveller count. This chat does not have live inventory or fares; the Flyamor team can confirm current options.";
  if (/price|cost|budget|rate/.test(q)) return "Travel costs depend on your dates, destination, availability and selected services. I don't have live prices here. Share your destination, dates and approximate budget and the Flyamor team can help with an enquiry.";
  if (/destination|where|suggest|recommend/.test(q)) return "I can help narrow down destinations. Are you looking for a beach break, city experience, nature, adventure or a family holiday? Also share your approximate travel month and budget range.";
  if (/hi|hello|hey|namaste|नमस्ते/.test(q)) return "Hello! Welcome to Flyamor Travel Solutions. I'm Aira. Would you like help with holiday ideas, travel planning, flights, hotels or general visa preparation?";
  return "Thanks for your message. I can help with destinations, holiday planning, flights, hotels and general visa-preparation information. For personalised assistance, contact the Flyamor team at https://wa.me/919693445362.";
}

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }
  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
    return Response.json({ error: "Please start a new chat and try again." }, { status: 400 });
  }
  const messages: ChatMessage[] = [];
  for (const item of body.messages) {
    if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string" || !item.content.trim() || item.content.length > 1200) {
      return Response.json({ error: "One of the messages is invalid or too long." }, { status: 400 });
    }
    messages.push({ role: item.role, content: item.content.trim() });
  }
  if (messages[messages.length - 1].role !== "user") {
    return Response.json({ error: "Please send a new message." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json({ reply: fallbackReply(messages[messages.length - 1].content), mode: "guided" });
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_CHAT_MODEL || "gpt-4.1-mini",
        instructions: SYSTEM_PROMPT,
        input: messages.map(({ role, content }) => ({ role, content })),
        max_output_tokens: 420,
        store: false
      }),
      signal: AbortSignal.timeout(20000)
    });
    if (!upstream.ok) {
      return Response.json({ error: "Aira is temporarily unavailable. Please try again or contact our team on WhatsApp." }, { status: 502 });
    }
    const result = await upstream.json();
    const reply = typeof result.output_text === "string" ? result.output_text.trim() : "";
    if (!reply) return Response.json({ error: "Aira could not prepare a reply. Please try again." }, { status: 502 });
    return Response.json({ reply, mode: "ai" });
  } catch {
    return Response.json({ error: "Aira is temporarily unavailable. Please try again or contact our team on WhatsApp." }, { status: 502 });
  }
}
