"use client";

import { FormEvent, useMemo, useState } from "react";
import { MessageCircle, Send, X, Sparkles, Plane, FileCheck, Wallet, Headphones, RotateCcw, Languages } from "lucide-react";
import styles from "./FlyamorChatWidget.module.css";

type ChatMessage = { role: "user" | "assistant"; content: string };
const languages = [
  ["auto", "Auto-detect"], ["English", "English"], ["Hindi", "हिन्दी"], ["Punjabi", "ਪੰਜਾਬੀ"],
  ["Urdu", "اردو"], ["Bengali", "বাংলা"], ["Tamil", "தமிழ்"], ["Telugu", "తెలుగు"],
  ["Marathi", "मराठी"], ["Gujarati", "ગુજરાતી"], ["Spanish", "Español"], ["French", "Français"],
  ["German", "Deutsch"], ["Arabic", "العربية"], ["Chinese", "中文"], ["Japanese", "日本語"],
  ["Portuguese", "Português"], ["Russian", "Русский"], ["Italian", "Italiano"], ["Indonesian", "Bahasa Indonesia"],
  ["Turkish", "Türkçe"], ["Nepali", "नेपाली"]
];

export default function FlyamorChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("auto");
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", content: "Welcome to Flyamor! I’m Aira, your multilingual travel assistant. You can write in your preferred language, or choose one above. How may I help you plan your journey?" }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const transcript = useMemo(() => messages.map(m => `${m.role === "user" ? "Visitor" : "Aira"}: ${m.content}`).join("\n\n"), [messages]);
  const whatsappUrl = "https://wa.me/919693445362?text=" + encodeURIComponent("Hello Flyamor team, please help with my travel enquiry.\n\nConversation summary:\n" + transcript.slice(-3500));

  async function sendMessage(event?: FormEvent<HTMLFormElement>, suggested?: string) {
    event?.preventDefault();
    const content = (suggested ?? input).trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/aira-chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-16), preferredLanguage }) });
      const data = await response.json();
      if (!response.ok || !data.reply) throw new Error(data.error || "Aira is temporarily unavailable. Please try again.");
      setMessages(current => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection issue. Please try again.");
    } finally { setLoading(false); }
  }

  function reset() {
    setMessages([{ role: "assistant", content: "Let’s start a new conversation. You can write in any language you prefer. What would you like help with?" }]);
    setError("");
  }

  return <aside className={styles.chat} aria-label="Flyamor multilingual travel assistant">
    {open && <section className={styles.panel} aria-label="Aira chat">
      <header className={styles.header}>
        <span className={styles.brandIcon}>A</span>
        <div className={styles.brandText}><strong>Aira · Flyamor Assistant</strong><span><Sparkles size={11} style={{display:"inline",verticalAlign:"-2px"}}/> Multilingual travel support</span></div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button>
      </header>
      <div className={styles.toolbar}>
        <label htmlFor="aira-language"><Languages size={13} style={{display:"inline",verticalAlign:"-2px"}}/> Reply language</label>
        <select id="aira-language" className={styles.language} value={preferredLanguage} onChange={e => setPreferredLanguage(e.target.value)}>
          {languages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <div className={styles.messages} aria-live="polite">
        {messages.map((message, index) => <div key={index} className={message.role === "user" ? `${styles.row} ${styles.userRow}` : styles.row}>
          {message.role === "assistant" && <span className={styles.brandIcon}>A</span>}
          <p className={message.role === "user" ? `${styles.bubble} ${styles.userBubble}` : styles.bubble}>{message.content}</p>
        </div>)}
      </div>
      {loading && <div className={styles.typing}>Aira is preparing a reply…</div>}
      {error && <div className={`${styles.typing} ${styles.error}`}>{error}</div>}
      <div className={styles.suggestions}>
        <button type="button" onClick={() => void sendMessage(undefined, "Help me plan a trip") }><Plane size={12}/> Plan a trip</button>
        <button type="button" onClick={() => void sendMessage(undefined, "I need general visa preparation guidance") }><FileCheck size={12}/> Visa guidance</button>
        <button type="button" onClick={() => void sendMessage(undefined, "Tell me about the Flyamor Travel Hub") }><Wallet size={12}/> Travel Hub</button>
        <button type="button" onClick={() => void sendMessage(undefined, "Tell me about your travel services") }><Headphones size={12}/> Services</button>
      </div>
      <form className={styles.compose} onSubmit={sendMessage}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Write in any language…" aria-label="Your message" maxLength={3000}/>
        <button className={styles.send} type="submit" aria-label="Send message" disabled={!input.trim() || loading}><Send size={17}/></button>
      </form>
      <a className={styles.handoff} href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={15}/> Share conversation with Flyamor on WhatsApp</a>
      <small className={styles.disclaimer}>Aira provides general travel information, not live bookings, guaranteed prices or legal/immigration advice. Visa rules must be checked with official authorities. Never share passport or payment details here. WhatsApp opens a draft; you must review and send it yourself.</small>
      <button type="button" className={styles.reset} onClick={reset}><RotateCcw size={11} style={{display:"inline",verticalAlign:"-2px"}}/> Start a new conversation</button>
    </section>}
    <button type="button" className={styles.launcher} onClick={() => setOpen(v => !v)} aria-expanded={open}><span className={styles.launcherAvatar}>{open ? <X size={17}/> : <MessageCircle size={18}/>}</span>{open ? "Close Aira" : "Chat with Aira"}</button>
  </aside>;
}
