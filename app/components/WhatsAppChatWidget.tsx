"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, X, Send, PhoneCall, Plane, GraduationCap, BriefcaseBusiness, HelpCircle, ShieldCheck } from "lucide-react";

const WHATSAPP_NUMBER = "919693445362";
const quickTopics = [
  { label: "Visitor visa", icon: Plane, reply: "We can help you understand general visitor-visa processes and the information commonly needed for preparation. Requirements vary by destination and your circumstances." },
  { label: "Student visa", icon: GraduationCap, reply: "Student visa routes depend on your destination, course and institution. We can help you identify the official requirements to review before applying." },
  { label: "Work / business", icon: BriefcaseBusiness, reply: "Work and business routes have different eligibility rules. Tell our team your destination and travel purpose so they can point you to relevant official information." },
  { label: "Fees & process", icon: HelpCircle, reply: "Fees, timelines and document requirements vary by country and visa type. Government fees should always be checked on the official immigration website." },
];

export default function WhatsAppChatWidget() {
  const [open, setOpen] = useState(false);
  const [welcomeVisible, setWelcomeVisible] = useState(false);
  const [soundNeedsTap, setSoundNeedsTap] = useState(false);
  const soundPlayedRef = useRef(false);

  function playNotificationSound() {
    if (soundPlayedRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) { setSoundNeedsTap(true); return; }
      const context = new AudioContextClass();
      const play = () => {
        if (soundPlayedRef.current) { void context.close(); return; }
        soundPlayedRef.current = true;
        const master = context.createGain();
        master.gain.setValueAtTime(0.0001, context.currentTime);
        master.gain.exponentialRampToValueAtTime(0.24, context.currentTime + 0.025);
        master.gain.setValueAtTime(0.24, context.currentTime + 0.42);
        master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.75);
        master.connect(context.destination);
        // Original two-note notification chime, synthesized locally (no audio download).
        [880, 1174.66, 1396.91].forEach((frequency, index) => {
          const oscillator = context.createOscillator();
          const envelope = context.createGain();
          const startAt = context.currentTime + index * 0.13;
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(frequency, startAt);
          envelope.gain.setValueAtTime(0.0001, startAt);
          envelope.gain.exponentialRampToValueAtTime(index === 2 ? 0.5 : 0.34, startAt + 0.025);
          envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.48);
          oscillator.connect(envelope);
          envelope.connect(master);
          oscillator.start(startAt);
          oscillator.stop(startAt + 0.5);
        });
        window.setTimeout(() => void context.close(), 1100);
        setSoundNeedsTap(false);
      };
      if (context.state === "suspended") {
        void context.resume().then(() => {
          if (context.state === "running") play();
          else { setSoundNeedsTap(true); void context.close(); }
        }).catch(() => { setSoundNeedsTap(true); void context.close(); });
      } else play();
    } catch { setSoundNeedsTap(true); }
  }

  useEffect(() => {
    try {
      if (window.localStorage.getItem("flyamor-welcome-notification-shown") === "yes") return;
      window.localStorage.setItem("flyamor-welcome-notification-shown", "yes");
      setWelcomeVisible(true);
      const timer = window.setTimeout(playNotificationSound, 450);
      return () => window.clearTimeout(timer);
    } catch {
      setWelcomeVisible(true);
      const timer = window.setTimeout(playNotificationSound, 450);
      return () => window.clearTimeout(timer);
    }
  }, []);
  useEffect(() => {
    if (!soundNeedsTap || soundPlayedRef.current) return;
    const unlock = () => {
      playNotificationSound();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [soundNeedsTap]);

  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: "Hello! Welcome to Flyamor. I can help you find the right visa guidance. What would you like to know?" },
  ]);
  const [draft, setDraft] = useState("");

  function askTopic(label: string, reply: string) {
    setMessages(current => [...current, { from: "user", text: label }, { from: "bot", text: reply }]);
  }

  function sendToWhatsApp(text?: string) {
    const summary = text?.trim() || messages.filter(m => m.from === "user").map(m => m.text).join("\n");
    const message = ["Hello Flyamor, I need help with a visa enquiry.", "", summary || "Please guide me about your visa services."].join("\n");
    window.location.href = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
  }

  function requestWhatsAppCall() {
    const message = "Hello Flyamor, I would like to request a WhatsApp voice call. Please let me know when your team is available.";
    window.location.href = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
  }

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setMessages(current => [...current, { from: "user", text: value }, { from: "bot", text: "Thanks for sharing. I’m a quick-guidance assistant, so our team can help with specific questions. Continue to WhatsApp and send this enquiry to Flyamor." }]);
    setDraft("");
  }

  return <>
    {!open && welcomeVisible && <div className="fly-chat-welcome" role="status"><button type="button" className="fly-chat-welcome-close" onClick={() => setWelcomeVisible(false)} aria-label="Dismiss welcome message"><X size={14}/></button><span className="fly-chat-welcome-kicker">WELCOME TO FLYAMOR</span><strong>Planning your next journey?</strong><p>Ask us about visitor, student or work visa guidance. We’re happy to help you get started.</p>{soundNeedsTap && <button type="button" className="fly-chat-sound-enable" onClick={playNotificationSound}>Enable notification sound</button>}<button type="button" className="fly-chat-welcome-cta" onClick={() => { setOpen(true); setWelcomeVisible(false); }}>Start a chat <MessageCircle size={14}/></button></div>}
    {open && <section className="fly-chat-panel" aria-label="Flyamor chat assistant">
      <header className="fly-chat-header">
        <span className="fly-chat-avatar"><MessageCircle size={19}/></span>
        <span><strong>Flyamor Assistant</strong><small><i/> Here to guide you</small></span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19}/></button>
      </header>
      <div className="fly-chat-body" aria-live="polite">
        <div className="fly-chat-date">QUICK VISA GUIDANCE</div>
        {messages.map((message, index) => <div key={index} className={`fly-chat-message ${message.from === "user" ? "is-user" : "is-bot"}`}>{message.text}</div>)}
        <div className="fly-chat-suggestions">
          {quickTopics.map(({ label, icon: Icon, reply }) => <button key={label} type="button" onClick={() => askTopic(label, reply)}><Icon size={15}/>{label}</button>)}
        </div>
      </div>
      <form className="fly-chat-compose" onSubmit={submitMessage}>
        <input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Type your question..." aria-label="Type your question" maxLength={500}/>
        <button type="submit" aria-label="Add message"><Send size={17}/></button>
      </form>
      <div className="fly-chat-footer">
        <span><ShieldCheck size={13}/> Don’t share private documents or sensitive details.</span>
        <div className="fly-chat-actions">
          <button type="button" className="fly-chat-call-button" onClick={requestWhatsAppCall}><PhoneCall size={15}/> Request WhatsApp call</button>
          <button type="button" onClick={() => sendToWhatsApp()}>Continue on WhatsApp <Send size={13}/></button>
        </div>
      </div>
    </section>}
    <button type="button" className={`fly-chat-launcher ${open ? "is-open" : ""}`} onClick={() => setOpen(value => !value)} aria-label={open ? "Close Flyamor chat" : "Chat with Flyamor"}>
      {open ? <X size={23}/> : <><MessageCircle size={22}/><span>Chat with us</span></>}
    </button>
  </>;
}
