"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, ShieldCheck, Globe2, MessageCircle, Send } from "lucide-react";
import InfoPageShell from "../components/InfoPageShell";

const WHATSAPP_NUMBER = "919693445362";

export default function ContactPage(){
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [destination,setDestination]=useState("");
  const [service,setService]=useState("Visa guidance");
  const [travelDate,setTravelDate]=useState("");
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");

  function submitEnquiry(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();
    setError("");
    if(!name.trim()||!phone.trim()||!destination.trim()){
      setError("Please add your name, contact number and destination.");
      return;
    }
    const text=[
      "Hello Flyamor! I would like to make a travel enquiry.",
      "",
      "Name: "+name.trim(),
      "My contact number: "+phone.trim(),
      "Destination: "+destination.trim(),
      "Support needed: "+service,
      "Intended travel date: "+(travelDate||"Not decided"),
      "Additional details: "+(message.trim()||"Not provided"),
    ].join("\n");
    window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
  }

  return <InfoPageShell eyebrow="CONTACT FLYAMOR" title={<>Start with the<br/><em>right information.</em></>} intro="Tell us where you would like to go and what support you need. Submit the enquiry to continue securely in WhatsApp." image="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=75" imageAlt="Professional travel consultation">
    <section className="flyamor-contact-live">
      <div className="flyamor-contact-form-wrap">
        <span className="eyebrow">TRAVEL & VISA ENQUIRY</span>
        <h2>Let's plan your <em>next step.</em></h2>
        <p>Complete the short form. It will open WhatsApp with your enquiry ready to send to our team.</p>
        <form className="flyamor-contact-form" onSubmit={submitEnquiry}>
          <label>Your name<input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" maxLength={80} placeholder="Enter your name" required/></label>
          <label>Your contact number<input value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" inputMode="tel" maxLength={25} placeholder="Include country code" required/></label>
          <label>Destination<input value={destination} onChange={e=>setDestination(e.target.value)} maxLength={80} placeholder="e.g. United Kingdom" required/></label>
          <label>What do you need help with?<select value={service} onChange={e=>setService(e.target.value)}><option>Visa guidance</option><option>Flight enquiry</option><option>Hotel / accommodation</option><option>Holiday package</option><option>Travel planning</option><option>Other enquiry</option></select></label>
          <label>Intended travel date (optional)<input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)}/></label>
          <label>Additional details (optional)<textarea value={message} onChange={e=>setMessage(e.target.value)} maxLength={700} rows={4} placeholder="Share general details about your plans. Please do not include passport or payment information."/></label>
          {error&&<p className="flyamor-contact-error" role="alert">{error}</p>}
          <button className="flyamor-contact-submit" type="submit"><MessageCircle size={17}/> Continue to WhatsApp <ArrowUpRight size={16}/></button>
        </form>
        <small className="flyamor-contact-privacy"><ShieldCheck size={15}/> Do not enter passport numbers, identity documents, passwords or payment details in this form.</small>
      </div>
      <aside className="flyamor-contact-aside">
        <div className="flyamor-contact-channel"><MessageCircle size={22}/><span className="eyebrow">WHATSAPP ENQUIRIES</span><strong>+91 96934 45362</strong><a href="https://wa.me/919693445362?text=Hello%20Flyamor%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={14}/></a></div>
        <article><Mail/><h3>Before you enquire</h3><p>Share your destination, broad travel purpose and the general support you need. Our team can respond with next steps.</p></article>
        <article><Globe2/><h3>Official visa information</h3><p>Visa requirements depend on nationality, destination and individual circumstances. Always verify current rules with the relevant official authority.</p><a href="/travel-hub">Visit Travel Hub <ArrowUpRight size={14}/></a></article>
      </aside>
    </section>
  </InfoPageShell>;
}
