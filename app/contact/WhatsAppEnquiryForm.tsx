"use client";
import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, ShieldCheck } from "lucide-react";

const WHATSAPP_NUMBER = "919693445362";

export default function WhatsAppEnquiryForm() {
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [email,setEmail]=useState("");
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
      `Email: ${email.trim() || "Not provided"}`,
      `Destination: ${country}`,
      `Visa category: ${visa}`,
      `Message: ${message.trim() || "Not provided"}`,
    ].join("\n");
    // Open the WhatsApp app with the enquiry pre-filled; the visitor reviews and sends it.
    const url = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(enquiry)}`;
    window.location.href = url;
  }

  return <section className="wa-enquiry-section" id="whatsapp-enquiry">
    <div className="wa-enquiry-intro">
      <span className="eyebrow">WHATSAPP ENQUIRY</span>
      <h2>Let’s plan<br/><em>your next journey.</em></h2>
      <p>Tell us a little about your travel plans. Your details will be added to a WhatsApp message so our team can help you with the next steps.</p>
      <div className="wa-enquiry-promise"><MessageCircle size={19}/><span><strong>Chat with our travel team</strong><small>+91 96934 45362</small></span></div>
      <div className="wa-enquiry-privacy"><ShieldCheck size={17}/><span>Your email is optional. Share only the details needed for your enquiry.</span></div>
    </div>
    <form className="wa-enquiry-form" onSubmit={submitEnquiry}>
      <div className="wa-form-heading"><span>YOUR TRAVEL ENQUIRY</span><ShieldCheck size={20}/></div>
      <p className="wa-form-subheading">Fields marked * are required.</p>
      <label htmlFor="wa-name">Full name <span>*</span></label>
      <input id="wa-name" name="name" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Saurabh Anand" required maxLength={90}/>
      <label htmlFor="wa-phone">Phone / WhatsApp number <span>*</span></label>
      <input id="wa-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Include country code if outside India" required maxLength={24}/>
      <label htmlFor="wa-email">Email address <span className="wa-optional-label">(optional)</span></label>
      <div className="wa-email-field"><Mail size={17}/><input id="wa-email" name="email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" maxLength={120}/></div>
      <div className="wa-form-two">
        <div><label htmlFor="wa-country">Travel destination <span>*</span></label><select id="wa-country" name="country" value={country} onChange={e=>setCountry(e.target.value)}><option>USA</option><option>United Kingdom</option><option>Canada</option><option>Australia</option><option>Schengen / Europe</option><option>UAE</option><option>Other</option></select></div>
        <div><label htmlFor="wa-visa">Visa category <span>*</span></label><select id="wa-visa" name="visa" value={visa} onChange={e=>setVisa(e.target.value)}><option>Visitor Visa</option><option>Student Visa</option><option>Work Visa</option><option>Business Visa</option><option>Other / Not sure</option></select></div>
      </div>
      <label htmlFor="wa-message">Your message <span className="wa-optional-label">(optional)</span></label>
      <textarea id="wa-message" name="message" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us briefly about your travel plans or questions..." rows={4} maxLength={1000}/>
      <button className="wa-submit-button" type="submit"><MessageCircle size={18}/> Continue to WhatsApp <Send size={15}/></button>
      <p className="wa-form-note">WhatsApp will open with your enquiry ready. Review the details and tap Send in the app. Please do not include passport numbers, identity documents, passwords or payment details.</p>
    </form>
  </section>;
}
