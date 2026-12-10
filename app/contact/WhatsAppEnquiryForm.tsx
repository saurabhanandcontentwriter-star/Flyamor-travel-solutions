"use client";
import { useState, type FormEvent } from "react";
import { MessageCircle, Send, ShieldCheck } from "lucide-react";

const WHATSAPP_NUMBER = "919693445362";

export default function WhatsAppEnquiryForm() {
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [country,setCountry]=useState("USA");
  const [visa,setVisa]=useState("Visitor Visa");
  const [message,setMessage]=useState("");

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = [
      "New Flyamor Website Enquiry",
      "",
      `Name: ${name.trim()}`,
      `Customer WhatsApp / Phone: ${phone.trim()}`,
      `Destination: ${country}`,
      `Visa category: ${visa}`,
      `Message: ${message.trim() || "Not provided"}`,
    ].join("\n");
    // Use WhatsApp's native app URL scheme instead of sending users to the WhatsApp website.
    const url = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(enquiry)}`;
    window.location.href = url;
  }

  return <section className="wa-enquiry-section" id="whatsapp-enquiry">
    <div className="wa-enquiry-intro">
      <span className="eyebrow">WHATSAPP ENQUIRY</span>
      <h2>Let’s talk about<br/><em>your next journey.</em></h2>
      <p>Share a few details about your travel plans. Submit the form and the WhatsApp app will open with your enquiry message ready to send to our team.</p>
      <div className="wa-enquiry-promise"><MessageCircle size={19}/><span><strong>Direct WhatsApp connection</strong><small>+91 96934 45362</small></span></div>
    </div>
    <form className="wa-enquiry-form" onSubmit={submitEnquiry}>
      <div className="wa-form-heading"><span>01 / YOUR DETAILS</span><ShieldCheck size={20}/></div>
      <label htmlFor="wa-name">Full name</label>
      <input id="wa-name" name="name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name" required maxLength={90}/>
      <label htmlFor="wa-phone">Your phone / WhatsApp number</label>
      <input id="wa-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Enter your contact number" required maxLength={24}/>
      <div className="wa-form-two">
        <div><label htmlFor="wa-country">Destination</label><select id="wa-country" name="country" value={country} onChange={e=>setCountry(e.target.value)}><option>USA</option><option>United Kingdom</option><option>Canada</option><option>Australia</option><option>Schengen / Europe</option><option>UAE</option><option>Other</option></select></div>
        <div><label htmlFor="wa-visa">Visa category</label><select id="wa-visa" name="visa" value={visa} onChange={e=>setVisa(e.target.value)}><option>Visitor Visa</option><option>Student Visa</option><option>Work Visa</option><option>Business Visa</option><option>Other / Not sure</option></select></div>
      </div>
      <label htmlFor="wa-message">How can we help? <span>(optional)</span></label>
      <textarea id="wa-message" name="message" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us briefly about your travel plans..." rows={4} maxLength={1000}/>
      <button className="wa-submit-button" type="submit"><MessageCircle size={18}/> Open WhatsApp App <Send size={15}/></button>
      <p className="wa-form-note">The WhatsApp app must be installed on your device. Your enquiry will be pre-filled; review it and tap Send in WhatsApp. Do not include passport numbers, identity documents, passwords or payment details.</p>
    </form>
  </section>;
}
