"use client";

import { useState } from "react";

export default function FlyamorEnquiryPopup() {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(true);
  return <>
    {notice && <div className="flyamor-notice" role="status"><div><strong>Planning a journey?</strong><span>Explore travel services, destinations and holiday ideas.</span></div><button onClick={() => setNotice(false)} aria-label="Dismiss notification">×</button></div>}
    <button className="flyamor-enquiry-launch" onClick={() => setOpen(true)}>Quick enquiry <span>↗</span></button>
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
