"use client";

import { useState } from "react";

function playPopupTone() {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine"; oscillator.frequency.setValueAtTime(740, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(990, context.currentTime + 0.12);
    gain.gain.setValueAtTime(0.0001, context.currentTime); gain.gain.exponentialRampToValueAtTime(0.07, context.currentTime + 0.02); gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.2);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 0.21);
    oscillator.onended = () => { void context.close(); };
  } catch { /* Sound is optional; popup still works if audio is unavailable. */ }
}

export default function FlyamorEnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(true);
  return <>
    {notice && <div className="flyamor-notice" role="status"><div><strong>Planning a journey?</strong><span>Explore travel services, destinations and holiday ideas.</span></div><button onClick={() => setNotice(false)} aria-label="Dismiss notification">×</button></div>}
    <button className="flyamor-enquiry-launch" onClick={() => { playPopupTone(); setOpen(true); }}>Quick enquiry <span>↗</span></button>
    {open && <div className="flyamor-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className="flyamor-enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="flyamor-enquiry-title">
        <button className="flyamor-modal-close" onClick={() => setOpen(false)} aria-label="Close enquiry popup">×</button>
        <span className="eyebrow">LET'S PLAN YOUR JOURNEY</span><h2 id="flyamor-enquiry-title">How can we <em>help?</em></h2>
        <p>Choose the best next step. The full enquiry form is available on our contact page.</p>
        <a className="button button-dark" href="/contact">Open contact & enquiry form ↗</a>
        <a className="flyamor-modal-secondary" href="/travel-hub">Open Travel Hub checklist</a>
        <small>Please do not share passport numbers or sensitive personal information in a general enquiry.</small>
      </section>
    </div>}
  </>;
}
