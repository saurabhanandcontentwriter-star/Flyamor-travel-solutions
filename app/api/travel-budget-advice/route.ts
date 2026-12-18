export const runtime = "nodejs";

type BudgetInput = {
  destination?: string;
  days?: number;
  travellers?: number;
  flightPerPerson?: number;
  accommodationPerNight?: number;
  dailyPerPerson?: number;
  otherCosts?: number;
  total?: number;
};

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "AI budget advice is not connected yet. Add OPENAI_API_KEY in Vercel → Project Settings → Environment Variables, then redeploy." },
      { status: 503 }
    );
  }

  let body: BudgetInput;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Please check the budget details and try again." }, { status: 400 });
  }

  const values = [
    body.days, body.travellers, body.flightPerPerson,
    body.accommodationPerNight, body.dailyPerPerson, body.otherCosts, body.total,
  ];
  if (values.some((value) => typeof value !== "number" || !Number.isFinite(value) || value < 0) ||
      !body.destination || body.destination.length > 80 ||
      (body.days ?? 0) < 1 || (body.days ?? 0) > 90 ||
      (body.travellers ?? 0) < 1 || (body.travellers ?? 0) > 20) {
    return Response.json({ error: "Please enter valid trip details and cost estimates." }, { status: 400 });
  }

  const prompt = [
    "You are Flyamor's travel budget planning assistant.",
    "Give concise, practical budgeting observations in 4-6 short bullet points.",
    "Use only the user's supplied estimates; do not invent live fares, hotel prices, visa fees, exchange rates, or destination costs.",
    "Mention likely missing cost categories such as local transport, meals, insurance, visa fees, taxes and a contingency reserve where relevant.",
    "Do not make financial guarantees. State that the result is an estimate and the traveller should verify current prices.",
    "Currency is INR (₹).",
    JSON.stringify(body),
  ].join("\n");

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-4.1-mini", input: prompt, max_output_tokens: 350 }),
    });
    const result = await upstream.json();
    if (!upstream.ok) {
      return Response.json({ error: "The AI service could not complete the request. Please try again later." }, { status: 502 });
    }
    const advice = typeof result.output_text === "string" ? result.output_text.trim() : "";
    if (!advice) return Response.json({ error: "The AI assistant returned no advice. Please try again." }, { status: 502 });
    return Response.json({ advice });
  } catch {
    return Response.json({ error: "The AI assistant is temporarily unavailable. Please try again." }, { status: 502 });
  }
}
