"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, ClipboardCheck, Compass, Copy, Download, Globe2, Plane, Search, ShieldCheck, Wallet } from "lucide-react";

const countries = [
  {name:"United Kingdom",code:"UK",purposes:["Tourism / Visit","Study","Work"],authority:"UK Visas and Immigration",url:"https://www.gov.uk/browse/visas-immigration"},
  {name:"Canada",code:"CA",purposes:["Tourism / Visit","Study","Work"],authority:"Government of Canada",url:"https://www.canada.ca/en/services/immigration-citizenship.html"},
  {name:"United States",code:"US",purposes:["Tourism / Visit","Study","Work / Business"],authority:"U.S. Department of State",url:"https://travel.state.gov/content/travel/en/us-visas.html"},
  {name:"Schengen Area",code:"EU",purposes:["Tourism / Visit","Study","Work"],authority:"EU Immigration Portal",url:"https://immigration-portal.ec.europa.eu/index_en"},
  {name:"Australia",code:"AU",purposes:["Tourism / Visit","Study","Work"],authority:"Department of Home Affairs",url:"https://immi.homeaffairs.gov.au/"},
  {name:"United Arab Emirates",code:"UAE",purposes:["Tourism / Visit","Work / Business"],authority:"UAE Government Portal",url:"https://u.ae/en/information-and-services/visa-and-emirates-id"},
];

const checklistByPurpose: Record<string,string[]> = {
  "Tourism / Visit":["Check the correct visitor visa category for your nationality","Review passport validity requirements","Confirm official application form and fee","Prepare travel purpose and itinerary information","Review accommodation and funding evidence requirements","Check appointment, biometrics and processing instructions","Verify all details on the destination authority website"],
  "Study":["Check the study-permit/student-visa route","Confirm institution and course documentation","Review official financial-evidence requirements","Check health, biometrics and police-certificate rules where applicable","Review application forms, fees and deadlines","Confirm travel conditions and work rights from official sources"],
  "Work":["Check whether a work permit or sponsored route is required","Review employer, sponsor and occupation requirements","Confirm qualification and experience evidence rules","Check official forms, fees and health requirements","Review work conditions and visa validity","Verify requirements with the destination authority"],
  "Work / Business":["Identify the correct business or work visitor category","Check permitted activities and length of stay","Review invitation or employer evidence requirements","Confirm official application forms and fees","Check whether work authorization is required for the planned activity"],
};

export default function TravelHubPage(){
  const [destination,setDestination]=useState("United Kingdom");
  const [purpose,setPurpose]=useState("Tourism / Visit");
  const [nationality,setNationality]=useState("India");
  const [checked,setChecked]=useState<string[]>([]);
  const [fee,setFee]=useState("0");
  const [service,setService]=useState("0");
  const [travel,setTravel]=useState("0");
  const [bookingName,setBookingName]=useState("");
  const [bookingDate,setBookingDate]=useState("");
  const [bookingTopic,setBookingTopic]=useState("Visa guidance");
  const [reference,setReference]=useState("");
  const [referral,setReferral]=useState("");
  const selected=countries.find(c=>c.name===destination) || countries[0];
  const checklist=checklistByPurpose[purpose] || checklistByPurpose["Tourism / Visit"];
  const total=useMemo(()=>[fee,service,travel].reduce((sum,v)=>sum+(Number(v)||0),0),[fee,service,travel]);
  const completed=checklist.filter(item=>checked.includes(item)).length;

  function downloadChecklist(){
    const textContent=[`FLYAMOR PREPARATION CHECKLIST`,`Destination: ${destination}`,`Purpose: ${purpose}`,`Nationality: ${nationality}`,"",...checklist.map(item=>`${checked.includes(item)?"[x]":"[ ]"} ${item}`),"",`Official source: ${selected.url}`,"This is a general preparation aid, not an official or exhaustive document list. Verify current requirements with the destination authority."].join("\n");
    const blob=new Blob([textContent],{type:"text/plain;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="flyamor-visa-checklist.txt";a.click();URL.revokeObjectURL(url);
  }
  function book(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const msg=`Hello Flyamor, I would like to request a consultation. Name: ${bookingName}. Preferred date: ${bookingDate}. Topic: ${bookingTopic}. Please confirm availability.`;
    window.open(`https://wa.me/919693445362?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer");
  }
  async function copyReferral(){
    const link=typeof window!=="undefined"?window.location.origin+"/?ref=FLYAMOR": "https://flyamor-travel-solutions.vercel.app/?ref=FLYAMOR";
    try{await navigator.clipboard.writeText(link);setReferral("Referral link copied.");}catch{setReferral(link);}
  }
  return <main className="hub-page">
    <header className="hub-header"><Link href="/" className="hub-logo"><img src="/flyamor-logo.svg" alt="Flyamor"/></Link><Link href="/" className="hub-back"><ArrowLeft size={15}/> Back to website</Link></header>
    <section className="hub-hero"><span className="hub-eyebrow"><Compass size={14}/> FLYAMOR TRAVEL HUB</span><h1>Your journey,<br/><em>better prepared.</em></h1><p>Explore visa pathways, build a preparation checklist, estimate your trip budget and request a consultation — all in one place.</p><div className="hub-hero-links"><a href="#visa-finder">Find a visa route <ArrowUpRight size={14}/></a><a href="#checklist">Build a checklist <ArrowUpRight size={14}/></a></div></section>
    <section className="hub-section" id="visa-finder"><div className="hub-section-title"><span>01 / SMART VISA FINDER</span><h2>Start with your <em>destination.</em></h2><p>Get directed to the relevant official immigration authority. This tool does not determine eligibility.</p></div><div className="hub-panel hub-finder">
      <label>Destination<select value={destination} onChange={e=>setDestination(e.target.value)}>{countries.map(c=><option key={c.code}>{c.name}</option>)}</select></label>
      <label>Travel purpose<select value={purpose} onChange={e=>{setPurpose(e.target.value);setChecked([]);}}>{["Tourism / Visit","Study","Work","Work / Business"].map(p=><option key={p}>{p}</option>)}</select></label>
      <label>Nationality / passport country<input value={nationality} onChange={e=>setNationality(e.target.value)} maxLength={60}/></label>
      <div className="hub-result"><Globe2 size={22}/><div><strong>{selected.authority}</strong><p>Review the latest {destination} requirements for {purpose.toLowerCase()} travel. Requirements depend on nationality and personal circumstances.</p><a href={selected.url} target="_blank" rel="noreferrer">Open official immigration information <ArrowUpRight size={13}/></a></div></div>
    </div></section>
    <section className="hub-section" id="checklist"><div className="hub-section-title"><span>02 / CHECKLIST BUILDER</span><h2>Prepare one step at a <em>time.</em></h2><p>Tick off general preparation tasks and download your checklist.</p></div><div className="hub-panel">
      <div className="hub-check-head"><div><strong>{destination} · {purpose}</strong><small>{completed} of {checklist.length} tasks completed</small></div><div className="hub-progress"><i style={{width:`${completed/checklist.length*100}%`}}/></div></div>
      <div className="hub-check-list">{checklist.map(item=><label key={item}><input type="checkbox" checked={checked.includes(item)} onChange={e=>setChecked(old=>e.target.checked?[...old,item]:old.filter(x=>x!==item))}/><span>{item}</span></label>)}</div>
      <button className="hub-button" onClick={downloadChecklist}><Download size={15}/> Download checklist</button>
      <p className="hub-note">This is a general preparation checklist, not an official or exhaustive document list. Always confirm current requirements with the relevant authority.</p>
    </div></section>
    <section className="hub-section" id="budget"><div className="hub-section-title"><span>03 / COST ESTIMATOR</span><h2>Plan your travel <em>budget.</em></h2><p>Enter amounts from official sources and your own estimates. No government fees are assumed.</p></div><div className="hub-panel hub-budget">
      <label>Currency<select id="hub-currency" defaultValue="INR"><option>INR</option><option>USD</option><option>GBP</option><option>EUR</option><option>CAD</option><option>AUD</option><option>AED</option></select></label>
      <label>Official visa / application fee<input type="number" min="0" value={fee} onChange={e=>setFee(e.target.value)}/></label>
      <label>Consultancy / service estimate<input type="number" min="0" value={service} onChange={e=>setService(e.target.value)}/></label>
      <label>Travel and other expenses<input type="number" min="0" value={travel} onChange={e=>setTravel(e.target.value)}/></label>
      <div className="hub-total"><Wallet size={20}/><span>Estimated total</span><strong>{total.toLocaleString("en-IN",{maximumFractionDigits:2})} <small id="hub-currency-label">currency units</small></strong></div>
      <p className="hub-note">Planning estimate only. Check official fee pages for current charges, exchange rates and any additional costs.</p>
    </div></section>
    <section className="hub-section" id="compare"><div className="hub-section-title"><span>04 / DESTINATION COMPARISON</span><h2>Compare official <em>visa resources.</em></h2><p>Open each destination's official portal to compare the routes relevant to your circumstances.</p></div><div className="hub-country-grid">{countries.map(c=><article className="hub-country-card" key={c.code}><span>{c.code}</span><h3>{c.name}</h3><p>{c.purposes.join(" · ")}</p><a href={c.url} target="_blank" rel="noreferrer">Official information <ArrowUpRight size={13}/></a></article>)}</div></section>
    <section className="hub-section" id="appointment"><div className="hub-section-title"><span>05 / CONSULTATION BOOKING</span><h2>Plan a conversation with <em>Flyamor.</em></h2><p>Send a consultation request through WhatsApp. The team must confirm the appointment.</p></div><form className="hub-panel hub-booking" onSubmit={book}>
      <label>Your name<input required value={bookingName} onChange={e=>setBookingName(e.target.value)} maxLength={80}/></label><label>Preferred date<input required type="date" min={new Date().toISOString().slice(0,10)} value={bookingDate} onChange={e=>setBookingDate(e.target.value)}/></label><label>Consultation topic<select value={bookingTopic} onChange={e=>setBookingTopic(e.target.value)}><option>Visa guidance</option><option>Study abroad</option><option>Visitor travel</option><option>Work / business travel</option><option>General enquiry</option></select></label><button className="hub-button" type="submit"><CalendarDays size={15}/> Request appointment on WhatsApp</button>
    </form></section>
    <section className="hub-section" id="planner"><div className="hub-section-title"><span>06 / TRAVEL PLANNER</span><h2>Keep your trip <em>organised.</em></h2><p>Use this simple planning outline before departure.</p></div><div className="hub-country-grid"><article className="hub-country-card"><Plane/><h3>Before you apply</h3><p>Check route, eligibility rules, forms, fees and appointment instructions.</p></article><article className="hub-country-card"><ClipboardCheck/><h3>Before you travel</h3><p>Verify visa conditions, travel dates, insurance and entry requirements.</p></article><article className="hub-country-card"><ShieldCheck/><h3>Keep records safe</h3><p>Store copies securely and never share passwords or sensitive documents through public chat.</p></article></div></section>
    <section className="hub-section" id="tracking"><div className="hub-section-title"><span>07 / ENQUIRY TRACKING</span><h2>Need an update on an <em>existing enquiry?</em></h2><p>Tracking becomes available once Flyamor provides a case reference and connects it to its customer system.</p></div><div className="hub-panel hub-booking"><label>Enquiry reference<input value={reference} onChange={e=>setReference(e.target.value)} placeholder="Enter reference supplied by Flyamor"/></label><a className="hub-button" href={`https://wa.me/919693445362?text=${encodeURIComponent("Hello Flyamor, please help me check enquiry reference: "+reference)}`} target="_blank" rel="noreferrer">Ask Flyamor about this reference <ArrowUpRight size={14}/></a><p className="hub-note">This sends a status request; it does not display live case data.</p></div></section>
    <section className="hub-section" id="stories"><div className="hub-section-title"><span>08 / CUSTOMER STORIES</span><h2>Real experiences, <em>shared honestly.</em></h2><p>We only publish genuine customer feedback with permission. No sample or invented testimonials are shown here.</p></div><div className="hub-panel hub-story"><strong>Have you used Flyamor?</strong><p>Share feedback with the team. Your story may be considered for publication only after your explicit approval.</p><Link href="/contact" className="hub-text-link">Share feedback with Flyamor <ArrowUpRight size={14}/></Link></div></section>
    <section className="hub-section" id="updates"><div className="hub-section-title"><span>09 / VISA UPDATES & GUIDES</span><h2>Go straight to <em>official updates.</em></h2><p>Use authoritative sources for current forms, fees, policy changes and travel advisories.</p></div><div className="hub-country-grid">{countries.map(c=><article className="hub-country-card" key={c.code}><Search/><h3>{c.name} updates</h3><p>Official immigration and visa information.</p><a href={c.url} target="_blank" rel="noreferrer">Read official updates <ArrowUpRight size={13}/></a></article>)}</div></section>
    <section className="hub-section" id="referral"><div className="hub-section-title"><span>10 / REFERRAL SHARING</span><h2>Share Flyamor with <em>someone planning a trip.</em></h2></div><div className="hub-panel hub-story"><p>Share the website with a friend. This basic link is for sharing only; no referral reward or tracking programme is currently promised.</p><button className="hub-button" onClick={()=>void copyReferral()}><Copy size={15}/> Copy website referral link</button>{referral&&<p className="hub-note">{referral}</p>}</div></section>
    <section className="hub-section" id="client-portal"><div className="hub-section-title"><span>11 / CLIENT PORTAL & 12 / TEAM CRM</span><h2>Secure account tools need <em>verified access.</em></h2><p>Customer records, case files and internal lead management must be connected to secure authentication and a database before they can safely go live.</p></div><div className="hub-country-grid"><article className="hub-country-card"><ShieldCheck/><h3>Client portal</h3><p>Planned: private case updates, appointment details and secure document access after identity and account verification are implemented.</p><Link href="/contact">Contact Flyamor <ArrowUpRight size={13}/></Link></article><article className="hub-country-card"><ClipboardCheck/><h3>Admin CRM</h3><p>Planned: protected staff access, lead pipeline, follow-up reminders and role-based permissions. Not publicly exposed.</p><Link href="/contact">Contact Flyamor <ArrowUpRight size={13}/></Link></article></div></section>
    <footer className="hub-footer"><span>FLYAMOR TRAVEL SOLUTIONS</span><p>Independent visa-process information and travel-preparation guidance. Not a government agency or law firm. Visa decisions are made by the relevant authorities; no approval is guaranteed.</p><Link href="/">Return to Flyamor homepage <ArrowUpRight size={13}/></Link></footer>
  </main>;
}
