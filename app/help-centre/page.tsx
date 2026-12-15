"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Bot, Globe2, LoaderCircle, MessageCircle, Send, ShieldCheck, Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string; citations?: { url: string; title: string }[] };

const starters = [
  "I want to visit the UK. Where should I start?",
  "Help me understand the Canada study permit process.",
  "What documents are commonly needed for a Schengen visitor visa?",
  "How do I check the latest US visitor visa requirements?",
];

export default function HelpCentrePage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm Flyamor's AI assistant. I can help you understand visa routes, check official requirements, prepare a document checklist and plan your next steps.\n\nTo get started, tell me your destination and reason for travel. Please don't share passport numbers, bank details or identity documents." }
  ]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event?: FormEvent<HTMLFormElement>, text?: string) {
    event?.preventDefault();
    const value = (text ?? draft).trim();
    if (!value || loading) return;
    const next = [...messages, { role: "user" as const, content: value }];
    setMessages(next);
    setDraft("");
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/help-centre", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
      setMessages(current => [...current, { role: "assistant", content: data.answer, citations: data.citations || [] }]);
    } catch (err) {
      setMessages(current => current.slice(0, -1));
      setDraft(value);
      setError(err instanceof Error ? err.message : "The assistant is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return <main className="help-centre-page">
    <header className="help-centre-header">
      <Link href="/" className="help-centre-brand"><img src="/flyamor-logo.svg" alt="Flyamor Travel Solutions"/></Link>
      <Link href="/" className="help-centre-back"><ArrowLeft size={15}/> Back to website</Link>
    </header>
    <section className="help-centre-shell">
      <div className="help-centre-intro">
        <span className="help-centre-eyebrow"><Sparkles size={14}/> FLYAMOR SMART SUPPORT</span>
        <h1>Your visa questions.<br/><em>Clearer answers.</em></h1>
        <p>Chat with our AI assistant for destination-specific guidance, official information and a practical preparation plan.</p>
        <div className="help-centre-trust"><span><Globe2 size={15}/> Official sources first</span><span><ShieldCheck size={15}/> Privacy-conscious</span><span><Bot size={15}/> AI assistance, 24/7</span></div>
      </div>
      <section className="help-chat-card" aria-label="Flyamor AI Help Centre">
        <header className="help-chat-top">
          <span className="help-chat-avatar"><Bot size={22}/></span>
          <span><strong>Flyamor AI Assistant</strong><small><i/> Ready to help</small></span>
          <span className="help-chat-powered">AI SUPPORT</span>
        </header>
        <div className="help-chat-messages" aria-live="polite">
          {messages.map((message, index) => <article key={index} className={`help-chat-message ${message.role === "user" ? "user" : "assistant"}`}>
            <div className="help-chat-bubble">{message.content.split("\n").map((line, i) => <p key={i}>{line || "\u00a0"}</p>)}</div>
            {message.citations && message.citations.length > 0 && <div className="help-chat-sources"><strong>Sources</strong>{message.citations.map((source, i) => <a key={i} href={source.url} target="_blank" rel="noreferrer">{source.title}<ArrowUpRight size={12}/></a>)}</div>}
          </article>)}
          {loading && <div className="help-chat-loading"><LoaderCircle size={16}/> Checking information and preparing your answer…</div>}
          {messages.length === 1 && <div className="help-chat-starters">{starters.map(item => <button type="button" key={item} onClick={() => void sendMessage(undefined, item)}>{item}<ArrowUpRight size={13}/></button>)}</div>}
          {error && <div className="help-chat-error" role="alert">{error} <span>Your message is back in the box so you can retry.</span></div>}
        </div>
        <form className="help-chat-compose" onSubmit={sendMessage}>
          <textarea value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }} placeholder="Ask about a destination, visa route or document checklist…" maxLength={1500} rows={2} aria-label="Your question"/>
          <button type="submit" disabled={!draft.trim() || loading} aria-label="Send question"><Send size={18}/></button>
        </form>
        <p className="help-chat-disclaimer">General information only, not legal advice or a visa decision. Requirements can change; verify with the official authority before applying. Never share sensitive personal or financial information here.</p>
      </section>
      <p className="help-centre-human">Need the main website? <Link href="/contact">Visit Flyamor contact page <ArrowUpRight size={13}/></Link></p>
    </section>
  </main>;
}
