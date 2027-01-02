"use client";

import { FormEvent, useMemo, useState } from "react";
import { MessageCircle, Send, X, Sparkles, Bot, Plane, FileCheck, Wallet, Headphones, RotateCcw } from "lucide-react";

type Message = { from: "bot" | "user"; text: string };
type Flow = "idle" | "destination" | "dates" | "travellers" | "budget" | "visa-country" | "visa-purpose" | "contact";
type TripDetails = { destination: string; dates: string; travellers: string; budget: string; visaCountry: string; visaPurpose: string; contact: string };
const whatsapp = "https://wa.me/919693445362?text=";
const emptyDetails: TripDetails = { destination: "", dates: "", travellers: "", budget: "", visaCountry: "", visaPurpose: "", contact: "" };

function playUiTone(kind: "message" | "notification") {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass(), oscillator = context.createOscillator(), gain = context.createGain(), now = context.currentTime;
    oscillator.type = "sine"; oscillator.frequency.setValueAtTime(kind === "notification" ? 660 : 820, now);
    gain.gain.setValueAtTime(0.0001, now); gain.gain.exponentialRampToValueAtTime(0.025, now + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(now); oscillator.stop(now + 0.17); oscillator.onended = () => { void context.close(); };
  } catch { /* Audio is optional. */ }
}

function Avatar() {
  return <span className="flyamor-girl-avatar" role="img" aria-label="Flyamor virtual travel assistant"><span className="flyamor-avatar-hair"/><span className="flyamor-avatar-face"><i/><i/><b/></span><span className="flyamor-avatar-neck"/><span className="flyamor-avatar-body"/><span className="flyamor-avatar-sparkle">✦</span></span>;
}

function getReply(raw: string): string {
  const q = raw.toLowerCase();
  if (/^(hi|hello|hey|namaste|नमस्ते|हेलो)/.test(q)) return "Hello! Welcome to Flyamor Travel Solutions. I can help you plan a trip, understand general visa preparation, explore services and connect with our team. What would you like to do today?";
  if (/visa|वीजा|विसा|schengen|eta|passport|embassy|immigration/.test(q)) return "Visa requirements depend on your passport nationality, destination, travel purpose and individual circumstances. I can help you organise general preparation steps, but this is not legal or immigration advice and no visa outcome is guaranteed. Start a visa-preparation enquiry and I’ll collect the basic details.";
  if (/holiday|package|tour|trip|vacation|छुट्टी|पैकेज|plan/.test(q)) return "Let's plan your journey. I can collect your destination, approximate dates, traveller count and budget, then prepare an enquiry message for the Flyamor team. Shall we start?";
  if (/flight|air ticket|airfare|ticket|उड़ान/.test(q)) return "Flight fares and seats change frequently. Share your origin, destination and approximate dates through a travel enquiry; our team can check the options and confirm availability.";
  if (/hotel|stay|accommodation|होटल/.test(q)) return "Hotel options depend on destination, dates, occupancy and preferences. I can include your stay requirements in a travel enquiry for the team.";
  if (/price|cost|budget|rate|कितना|कीमत/.test(q)) return "There are no live prices in this chat. Total cost depends on travel dates, availability, destination and inclusions. Our trip enquiry can capture your approximate budget so the team can guide you.";
  if (/destination|where|dubai|bali|maldives|switzerland|कहाँ/.test(q)) return "You can explore destination inspiration on our Destinations page. If you tell me your preferred climate, trip style or budget, I can help you frame a useful enquiry.";
  if (/travel hub|checklist|check list|यात्रा सूची/.test(q)) return "The Travel Hub includes a UK visitor preparation checklist, progress tracking, a trip budget estimator, date-planning reminders and official guidance links. Open Travel Hub from the website navigation.";
  if (/contact|human|agent|team|whatsapp|call|फोन|बात/.test(q)) return "You can reach the Flyamor team directly on WhatsApp. I can also prepare a summary of your travel requirements to include in the message. Please do not send passport numbers, payment details or identity documents in this chat.";
  if (/thank|धन्यवाद/.test(q)) return "You're welcome! I can help you start a travel or visa-preparation enquiry whenever you're ready.";
  return "I can help with trip planning, destination ideas, holiday enquiries, flights, hotels, general visa-preparation information and the Travel Hub. For exact quotes, availability or case-specific visa advice, I’ll connect you with the Flyamor team.";
}

export default function FlyamorChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", text: "Welcome to Flyamor! I’m Aira, your travel information assistant. Choose a topic below or tell me what you’re planning." }]);
  const [flow, setFlow] = useState<Flow>("idle");
  const [details, setDetails] = useState<TripDetails>(emptyDetails);
  const [language, setLanguage] = useState<"English" | "Hinglish">("English");

  const enquiryText = useMemo(() => {
    const rows = ["Hello Flyamor, I would like assistance with my travel enquiry.", "", `Enquiry type: ${details.visaCountry ? "Visa preparation" : "Travel planning"}`];
    if (details.destination) rows.push(`Destination: ${details.destination}`);
    if (details.dates) rows.push(`Travel dates: ${details.dates}`);
    if (details.travellers) rows.push(`Travellers: ${details.travellers}`);
    if (details.budget) rows.push(`Approximate budget: ${details.budget}`);
    if (details.visaCountry) rows.push(`Visa destination: ${details.visaCountry}`);
    if (details.visaPurpose) rows.push(`Travel purpose: ${details.visaPurpose}`);
    if (details.contact) rows.push(`Preferred contact: ${details.contact}`);
    rows.push("", "Please let me know the next steps. Thank you.");
    return rows.join("\n");
  }, [details]);

  function bot(text: string) { setMessages(items => [...items, { from: "bot", text }]); playUiTone("message"); }
  function user(text: string) { setMessages(items => [...items, { from: "user", text }]); }

  function startTrip() {
    setDetails(emptyDetails); setFlow("destination");
    bot("Great! Let’s put together your trip enquiry. First, which destination or destinations are you considering?");
  }
  function startVisa() {
    setDetails(emptyDetails); setFlow("visa-country");
    bot("I can help organise a general visa-preparation enquiry. Which country are you planning to visit?");
  }

  function handleFlow(answer: string) {
    user(answer);
    if (flow === "destination") { setDetails(d => ({ ...d, destination: answer })); setFlow("dates"); bot("When are you hoping to travel? An approximate month or flexible dates are fine."); }
    else if (flow === "dates") { setDetails(d => ({ ...d, dates: answer })); setFlow("travellers"); bot("How many people will be travelling?"); }
    else if (flow === "travellers") { setDetails(d => ({ ...d, travellers: answer })); setFlow("budget"); bot("What is your approximate total trip budget? You can say ‘not sure’ if you haven't decided."); }
    else if (flow === "budget") { setDetails(d => ({ ...d, budget: answer })); setFlow("contact"); bot("How would you prefer the team to contact you — WhatsApp or email? Please don't enter your phone number or email here; the team can collect it securely through its enquiry channel."); }
    else if (flow === "visa-country") { setDetails(d => ({ ...d, visaCountry: answer })); setFlow("visa-purpose"); bot("What is the purpose of your visit — tourism, business, study, family visit or something else?"); }
    else if (flow === "visa-purpose") { setDetails(d => ({ ...d, visaPurpose: answer })); setFlow("contact"); bot("How would you prefer the team to contact you — WhatsApp or email? Please don't enter personal identity or passport details here."); }
    else if (flow === "contact") { setDetails(d => ({ ...d, contact: answer })); setFlow("idle"); bot("Thank you. Your enquiry summary is ready. Use the WhatsApp button below to send it to the Flyamor team. Nothing is submitted until you choose to open WhatsApp and send the message."); }
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    if (flow !== "idle") { handleFlow(text); return; }
    user(text);
    const q = text.toLowerCase();
    if (/start (a )?(trip|travel)|plan (a )?trip|holiday enquiry|trip enquiry/.test(q)) { startTrip(); return; }
    if (/visa enquiry|start visa|visa preparation/.test(q)) { startVisa(); return; }
    if (/^(yes|haan|ha|sure|start|let's start|chalo)$/.test(q) && messages.some(m => m.from === "bot" && /shall we start/.test(m.text))) { startTrip(); return; }
    bot(getReply(text));
  }

  function quickAction(label: string, action: "trip" | "visa" | "hub" | "services") {
    user(label);
    if (action === "trip") startTrip();
    else if (action === "visa") startVisa();
    else if (action === "hub") bot("The Travel Hub offers a UK visitor checklist, budget planner, date reminders and official links. <Open Travel Hub>.");
    else bot("Explore our services, holiday planning and travel support on the Services page. For a tailored quote, start a trip enquiry here.");
  }

  const sendLink = whatsapp + encodeURIComponent(enquiryText);
  return <aside className="flyamor-chat" aria-label="Flyamor travel assistant">
    {open && <section className="flyamor-chat-panel flyamor-chat-panel-pro" aria-label="Chat conversation">
      <header className="flyamor-chat-header">
        <Avatar/><div><strong>Aira · Flyamor Assistant</strong><span><i className="flyamor-online-dot"/> Available · Travel information assistant</span></div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button>
      </header>
      <div className="flyamor-chat-welcome">
        <span className="flyamor-welcome-chip"><Sparkles size={12}/> YOUR TRAVEL DESK</span>
        <strong>How can I help you today?</strong>
        <span>Plan a journey, prepare for a visa enquiry or explore our travel resources.</span>
        <div className="flyamor-chat-language"><button type="button" className={language === "English" ? "active" : ""} onClick={() => setLanguage("English")}>English</button><button type="button" className={language === "Hinglish" ? "active" : ""} onClick={() => setLanguage("Hinglish")}>हिन्दी / Hinglish</button></div>
      </div>
      <div className="flyamor-chat-messages" aria-live="polite">
        {messages.map((message, index) => <div className={message.from === "user" ? "flyamor-chat-user-row" : "flyamor-chat-bot-row"} key={index}>{message.from === "bot" && <Avatar/>}<p className={message.from === "user" ? "flyamor-chat-user-bubble" : "flyamor-chat-bot"}>{message.text}</p></div>)}
      </div>
      {flow === "idle" ? <div className="flyamor-chat-suggestions">
        <button type="button" onClick={() => quickAction("Plan a trip", "trip")}><Plane size={13}/> Plan a trip</button>
        <button type="button" onClick={() => quickAction("Visa preparation", "visa")}><FileCheck size={13}/> Visa guidance</button>
        <button type="button" onClick={() => quickAction("Travel Hub", "hub")}><Wallet size={13}/> Travel Hub</button>
        <button type="button" onClick={() => quickAction("Our services", "services")}><Headphones size={13}/> Our services</button>
      </div> : <div className="flyamor-chat-flow-note">Enquiry step in progress · You can type a short answer below.</div>}
      <form className="flyamor-chat-compose" onSubmit={sendMessage}>
        <input value={input} onChange={event => setInput(event.target.value)} placeholder={flow === "idle" ? "Ask about your journey…" : "Type your answer…"} aria-label="Type your message"/>
        <button type="submit" aria-label="Send message" disabled={!input.trim()}><Send size={17}/></button>
      </form>
      {flow === "idle" && (details.destination || details.visaCountry) && <a className="flyamor-chat-whatsapp" href={sendLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/> Send enquiry summary on WhatsApp</a>}
      {flow === "idle" && <button type="button" className="flyamor-chat-reset" onClick={() => { setDetails(emptyDetails); setFlow("idle"); setMessages([{from:"bot",text:"Let’s start fresh. What can I help you with?"}]); }}><RotateCcw size={12}/> Start a new conversation</button>}
      <small className="flyamor-chat-disclaimer">Aira is an automated information assistant, not a live agent or an AI-powered booking system. It does not check live prices, availability or visa decisions. Verify visa rules with official authorities. Never share passport numbers, payment details or sensitive documents here.</small>
    </section>}
    <button type="button" className="flyamor-chat-launcher" onClick={() => { if (!open) playUiTone("notification"); setOpen(v => !v); }} aria-expanded={open}><span className="flyamor-launcher-avatar"><Avatar/></span>{open ? "Close assistant" : "Chat with Aira"}</button>
  </aside>;
}
