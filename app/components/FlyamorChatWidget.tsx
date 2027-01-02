"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Clock3, MessageCircle, RotateCcw, Send, ShieldCheck, X } from "lucide-react";
import "../chat.css";

type ChatMessage = { role: "user" | "assistant"; content: string; time: number };
const QUICK_PROMPTS = ["Explore holiday packages", "Visa preparation help", "Flights & hotels", "Talk to the Flyamor team"];
const WHATSAPP = "https://wa.me/919693445362?text=Hello%20Flyamor%2C%20I%20need%20travel%20assistance.";

function welcome(): ChatMessage {
  return { role: "assistant", content: "Hello! I'm Aira, your Flyamor travel assistant. I can help you explore destinations, holiday ideas, travel services, general visa preparation information and ways to contact our team. What would you like help with?", time: Date.now() };
}

function formatTime(time: number) {
  return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit" }).format(time);
}

export default function FlyamorChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
      const id = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(id);
    }
  }, [open, messages, loading]);

  async function sendMessage(event?: FormEvent<HTMLFormElement>, suggested?: string) {
    event?.preventDefault();
    const text = (suggested ?? input).trim();
    if (!text || loading) return;
    const history = [...messages, { role: "user" as const, content: text, time: Date.now() }];
    setMessages(history);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12).map(({ role, content }) => ({ role, content })) }),
      });
      const data = await response.json();
      if (!response.ok || typeof data.reply !== "string") throw new Error(data.error || "Aira is temporarily unavailable. Please try again.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply, time: Date.now() }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function resetChat() {
    setMessages([welcome()]);
    setError("");
    setInput("");
  }

  return (
    <aside className="flyamor-ai-chat" aria-label="Flyamor virtual travel assistant">
      {open && <section className="flyamor-ai-panel" aria-label="Aira chat window">
        <header className="flyamor-ai-header">
          <div className="flyamor-ai-brandmark"><img src="/aira-avatar.svg" alt="Aira, Flyamor travel assistant" /><span className="flyamor-ai-status-dot"/></div>
          <div className="flyamor-ai-heading"><strong>Aira <span>by Flyamor</span></strong><small><i/> Online · Travel assistant</small></div>
          <button className="flyamor-ai-icon-btn" onClick={resetChat} aria-label="Start a new conversation" title="New conversation"><RotateCcw size={16}/></button>
          <button className="flyamor-ai-icon-btn" onClick={() => setOpen(false)} aria-label="Minimise chat"><ChevronDown size={20}/></button>
        </header>
        <div className="flyamor-ai-trust"><ShieldCheck size={13}/> Travel information assistant · Your messages are not saved by this widget.</div>
        <div className="flyamor-ai-thread" ref={scrollRef} aria-live="polite" aria-relevant="additions">
          <div className="flyamor-ai-date"><span>YOUR TRAVEL CONVERSATION</span></div>
          {messages.map((message, index) => <article className={message.role === "user" ? "flyamor-ai-message is-user" : "flyamor-ai-message is-assistant"} key={index}>
            {message.role === "assistant" && <span className="flyamor-ai-mini-avatar"><img src="/aira-avatar.svg" alt="" /></span>}
            <div className="flyamor-ai-message-content"><p>{message.content}</p><time><Clock3 size={10}/> {formatTime(message.time)} {message.role === "user" && <Check size={11}/>}</time></div>
          </article>)}
          {loading && <article className="flyamor-ai-message is-assistant"><span className="flyamor-ai-mini-avatar"><img src="/aira-avatar.svg" alt="" /></span><div className="flyamor-ai-typing" aria-label="Aira is typing"><i/><i/><i/></div></article>}
          {error && <div className="flyamor-ai-error" role="alert">{error} <button onClick={() => sendMessage(undefined, messages[messages.length - 1]?.role === "user" ? messages[messages.length - 1].content : input)}>Try again</button></div>}
        </div>
        {messages.length <= 1 && <div className="flyamor-ai-quick"><span>QUICK TOPICS</span>{QUICK_PROMPTS.map((prompt) => <button key={prompt} onClick={() => sendMessage(undefined, prompt)} disabled={loading}>{prompt}</button>)}</div>}
        <form className="flyamor-ai-compose" onSubmit={sendMessage}>
          <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask Aira anything about travel…" aria-label="Your message" maxLength={1200} disabled={loading}/>
          <button type="submit" aria-label="Send message" disabled={!input.trim() || loading}><Send size={17}/></button>
        </form>
        <div className="flyamor-ai-footer"><span>AI responses can be inaccurate. Verify visa rules with official authorities.</span><a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><MessageCircle size={12}/> WhatsApp team</a></div>
      </section>}
      <button className="flyamor-ai-launcher" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close Aira chat" : "Open Aira travel assistant"}>
        <span className="flyamor-ai-launcher-icon">{open ? <X size={21}/> : <MessageCircle size={22}/>}</span><span>{open ? "Close chat" : "Chat with Aira"}</span><i className="flyamor-ai-launcher-dot"/>
      </button>
    </aside>
  );
}
