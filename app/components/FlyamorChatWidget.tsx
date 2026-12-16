"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send, X, Sparkles, Bot } from "lucide-react";

type Message = { from: "bot" | "user"; text: string };

const whatsapp = "https://wa.me/919693445362?text=Hello%20Flyamor%2C%20I%20need%20travel%20assistance.";

function playUiTone(kind: "typing" | "message" | "notification") {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    const isTyping = kind === "typing";
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(kind === "notification" ? 660 : isTyping ? 520 : 880, now);
    if (kind === "notification") oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.14);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(isTyping ? 0.018 : 0.045, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (isTyping ? 0.075 : 0.19));
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(now); oscillator.stop(now + (isTyping ? 0.08 : 0.2));
    oscillator.onended = () => { void context.close(); };
  } catch { /* Sound is optional; chat remains usable if audio is blocked. */ }
}

function getReply(raw: string): string {
  const q = raw.toLowerCase();
  if (/^(hi|hello|hey|namaste|नमस्ते)/.test(q)) return "Hello! Welcome to Flyamor Travel Solutions. I can help with destinations, holiday planning, travel services, visa-process information and contacting our team. What would you like to explore?";
  if (/whatsapp|human|agent|team|contact|call|फोन|बात/.test(q)) return "You can contact the Flyamor team directly on WhatsApp using the green button below, or send an enquiry through our Contact page. Please don't share passport numbers or sensitive documents in chat.";
  if (/travel hub|checklist|check list|यात्रा सूची/.test(q)) return "Our Travel Hub has a step-by-step UK visitor preparation checklist, progress tracking and a PDF download. Open the Travel Hub page from the website menu.";
  if (/visa|वीजा|विसा|b1|b2|schengen|eta|passport/.test(q)) return "Flyamor provides general visa-process and application-preparation information. Requirements depend on your nationality, destination and circumstances and can change. Check the destination's official government website before applying. Explore our Visa Guidance page for more information.";
  if (/holiday|package|tour|trip|vacation|छुट्टी|पैकेज/.test(q)) return "We can help you explore holiday ideas and discuss a trip based on your destination, dates and preferences. Visit Holiday Packages or send an enquiry to our team. Availability and prices must be confirmed individually.";
  if (/flight|air ticket|airfare|ticket|उड़ान/.test(q)) return "For flight planning, share your origin, destination and approximate travel dates with our team on WhatsApp. Fares and availability change and must be confirmed at enquiry time.";
  if (/hotel|stay|accommodation|होटल/.test(q)) return "For hotel planning, tell our team your destination, dates and preferred type of stay through WhatsApp or the Contact page. Availability and prices need confirmation.";
  if (/destination|where|dubai|bali|maldives|switzerland|कहाँ/.test(q)) return "Explore destination inspiration on our Destinations page, including places such as Dubai, Bali, the Maldives and Switzerland. Tell us the kind of trip you have in mind and we can point you to relevant information.";
  if (/price|cost|budget|rate|कितना|कीमत/.test(q)) return "Prices depend on destination, dates, availability and the services included. Flyamor doesn't show live prices in this chat. Send your travel details to our team on WhatsApp for an enquiry.";
  if (/thank|धन्यवाद/.test(q)) return "You're welcome! Let me know if you'd like help exploring a destination, travel service or visa information.";
  return "Thanks for your question. I can currently help with travel services, destinations, holiday packages, flights, hotels, Travel Hub checklists and general visa-process information. For a question outside these topics, please message our team on WhatsApp so they can assist you.";
}

function Avatar() {
  return <span className="flyamor-girl-avatar" role="img" aria-label="Flyamor virtual travel assistant">
    <span className="flyamor-avatar-hair"/><span className="flyamor-avatar-face"><i/><i/><b/></span><span className="flyamor-avatar-neck"/><span className="flyamor-avatar-body"/>
    <span className="flyamor-avatar-sparkle">✦</span>
  </span>;
}

export default function FlyamorChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || typing) return;
    setMessages((items) => [...items, { from: "user", text }]);
    setInput("");
    playUiTone("typing");
    setTyping(true);
    window.setTimeout(() => {
      setMessages((items) => [...items, { from: "bot", text: getReply(text) }]);
      setTyping(false);
      playUiTone("message");
    }, 650);
  }

  return (
    <aside className="flyamor-chat" aria-label="Flyamor travel assistant">
      {open && <section className="flyamor-chat-panel" aria-label="Chat conversation">
        <header className="flyamor-chat-header">
          <Avatar/>
          <div><strong>Aira · Flyamor Assistant</strong><span><i className="flyamor-online-dot"/> Online · Travel information assistant</span></div>
          <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button>
        </header>
        <div className="flyamor-chat-welcome">
          <span className="flyamor-welcome-chip"><Sparkles size={12}/> YOUR TRAVEL COMPANION</span>
          <strong>Hi! Welcome to Flyamor.</strong>
          <span>I'm Aira. Ask me about holidays, destinations, flights, hotels, Travel Hub or general visa information.</span>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/> Chat with our team on WhatsApp</a>
        </div>
        <div className="flyamor-chat-messages" aria-live="polite">
          {messages.map((message, index) => <div className={message.from === "user" ? "flyamor-chat-user" : "flyamor-chat-bot-row"} key={index}>
            {message.from === "bot" && <Avatar/>}
            <p className={message.from === "user" ? "flyamor-chat-user-bubble" : "flyamor-chat-bot"}>{message.text}</p>
          </div>)}
          {typing && <div className="flyamor-chat-bot-row"><Avatar/><p className="flyamor-chat-bot flyamor-typing">Aira is typing…</p></div>}
        </div>
        <div className="flyamor-chat-suggestions">
          {["Visa guidance", "Holiday packages", "Travel checklist"].map((label) => <button type="button" key={label} onClick={() => {setMessages((items) => [...items, {from:"user",text:label},{from:"bot",text:getReply(label)}]); playUiTone("message");}}>{label}</button>)}
        </div>
        <form className="flyamor-chat-compose" onSubmit={sendMessage}>
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type your travel question…" aria-label="Type your message"/>
          <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}><Send size={17}/></button>
        </form>
        <small className="flyamor-chat-disclaimer">Aira provides general information, not live booking, legal or immigration advice. For detailed support, contact our team on WhatsApp. Never send passport or payment details here.</small>
      </section>}
      <button className="flyamor-chat-launcher" onClick={() => { if (!open) playUiTone("notification"); setOpen((value) => !value); }} aria-expanded={open}>
        <span className="flyamor-launcher-avatar"><Avatar/></span>{open ? "Close chat" : "Chat with Aira"}
      </button>
    </aside>
  );
}
