"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919693445362";

export default function HomeEnquiryForm() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [service,setService] = useState("");
  const [destination,setDestination] = useState("");
  const [message,setMessage] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = [
      "Hello Flyamor! I would like to make an enquiry.",
      "",
      "Name: " + name.trim(),
      "Email: " + email.trim(),
      "Service: " + service,
      "Destination: " + (destination.trim() || "Not decided"),
      "Details: " + (message.trim() || "Not provided"),
    ].join("\n");
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(enquiry), "_blank", "noopener,noreferrer");
  }
  return <form className="flyamor-home-enquiry-form" onSubmit={submit}>
    <label>Your name<input name="name" value={name} onChange={e=>setName(e.target.value)} autoComplete="name" maxLength={80} placeholder="How should we address you?" required /></label>
    <label>Email address<input name="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" maxLength={120} placeholder="you@example.com" required /></label>
    <label>What can we help you with?<select name="service" value={service} onChange={e=>setService(e.target.value)} required><option value="" disabled>Select a service</option><option>Visitor visa guidance</option><option>Student visa guidance</option><option>Work visa information</option><option>Document preparation</option><option>Transit visa information</option><option>Flights and hotels</option><option>Holiday package</option><option>Other enquiry</option></select></label>
    <label>Where would you like to go?<input name="destination" value={destination} onChange={e=>setDestination(e.target.value)} maxLength={80} placeholder="Your destination" /></label>
    <label>A little more about your plans<textarea name="message" value={message} onChange={e=>setMessage(e.target.value)} maxLength={700} rows={3} placeholder="Travel dates, number of travellers or questions..." /></label>
    <p className="form-note">Submitting opens WhatsApp with your enquiry details. Review the message and tap Send in WhatsApp. Please do not include passport numbers, identity documents or payment details.</p>
    <button className="button button-dark form-button" type="submit"><MessageCircle size={16}/> Continue to WhatsApp <ArrowUpRight size={16}/></button>
  </form>;
}
