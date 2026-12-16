"use client";

import { useState } from "react";
import { Bot, MessageCircle } from "lucide-react";

function playChatTone() {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass(); const oscillator = context.createOscillator(); const gain = context.createGain();
    oscillator.type = "sine"; oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, context.currentTime); gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.16);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 0.17); oscillator.onended = () => { void context.close(); };
  } catch { /* Optional notification tone. */ }
}

const replies: Record<string, string> = {
  "Visa services": "Flyamor shares general visa-process information for the USA, UK, Schengen countries, Canada, Australia, UAE and other destinations. Explore /services for details.",
  "Travel checklist": "Use our interactive travel checklist at /travel-hub to organise the information you may need before your trip.",
  "Talk to the team": "Please use the enquiry page at /contact. Avoid sharing passport numbers or other sensitive personal details in this chat.",
};

export default function FlyamorChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: "Welcome to Flyamor. What would you like help finding?" },
  ]);

  function choose(label: string) {
    setMessages((items) => [...items, { from: "user", text: label }, { from: "bot", text: replies[label] }]);
  }

  return (
    <aside className="flyamor-chat" aria-label="Flyamor help chat">
      {open && (
        <section className="flyamor-chat-panel" aria-label="Chat conversation">
          <header className="flyamor-chat-header"><span className="flyamor-bot-avatar" aria-label="Flyamor assistant avatar"><Bot size={22} /></span><div><strong>Flyamor Assistant</strong><span>Welcome! How can we help you travel?</span></div><button onClick={() => setOpen(false)} aria-label="Close chat">×</button></header>
          <div className="flyamor-chat-welcome"><strong>Welcome to Flyamor Travel Solutions!</strong><span>Ask about travel services, visa guidance or your next holiday.</span><a href="https://wa.me/919693445362?text=Hello%20Flyamor%2C%20I%20need%20travel%20assistance." target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/> Chat on WhatsApp</a></div>
          <div className="flyamor-chat-messages" aria-live="polite">
            {messages.map((message, index) => <p className={message.from === "user" ? "flyamor-chat-user" : "flyamor-chat-bot"} key={index}>{message.text}</p>)}
          </div>
          <div className="flyamor-chat-options">
            {Object.keys(replies).map((label) => <button key={label} onClick={() => choose(label)}>{label}</button>)}
          </div>
          <a className="flyamor-chat-contact" href="/contact">Open enquiry page ↗</a>
          <small>This is an automated information assistant, not a live agent or immigration authority. It cannot assess eligibility or guarantee visa outcomes.</small>
        </section>
      )}
      <button className="flyamor-chat-launcher" onClick={() => { if (!open) playChatTone(); setOpen((value) => !value); }} aria-expanded={open}>
        <span className="flyamor-chat-dot" />{open ? "Close chat" : "Chat with us"}
      </button>
    </aside>
  );
}
