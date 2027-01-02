"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownToLine, CheckCircle2, ChevronRight, FileCheck2, ShieldCheck, RotateCcw, ClipboardCheck, Globe2, PlaneTakeoff, FileText, ListChecks, CalendarDays, Wallet, Sparkles, ExternalLink, Route } from "lucide-react";


const WORLD_COUNTRIES = ["Afghanistan","Albania","Algeria","Andorra","Angola","Antigua and Barbuda","Argentina","Armenia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Central African Republic","Chad","Chile","China","Colombia","Comoros","Congo (Republic of the)","Costa Rica","Côte d’Ivoire","Croatia","Cuba","Cyprus","Czechia","Democratic Republic of the Congo","Denmark","Djibouti","Dominica","Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia","Eswatini","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Grenada","Guatemala","Guinea","Guinea-Bissau","Guyana","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kiribati","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Marshall Islands","Mauritania","Mauritius","Mexico","Micronesia","Moldova","Monaco","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palau","Palestine","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Samoa","San Marino","São Tomé and Príncipe","Saudi Arabia","Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Slovakia","Slovenia","Solomon Islands","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Suriname","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Timor-Leste","Togo","Tonga","Trinidad and Tobago","Tunisia","Türkiye","Turkmenistan","Tuvalu","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Vanuatu","Vatican City","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];

const taskGroups = [
  { title: "01 · Before you begin", intro: "Confirm the route and basic travel requirements.", tasks: ["Check whether you need a UK visa or an electronic travel authorisation (ETA)", "Choose the visitor route that matches your actual purpose of travel", "Review passport validity and identity details"] },
  { title: "02 · Plan your visit", intro: "Organise the information that explains your trip.", tasks: ["Write down your intended travel dates and length of stay", "Prepare a clear outline of your tourism or visit plans", "Review where you may stay and how the trip will be funded"] },
  { title: "03 · Prepare your application", intro: "Use current official instructions for forms and appointments.", tasks: ["Read the current application form guidance and fee information", "Check whether an appointment or biometrics are required"] },
  { title: "04 · Final review", intro: "Check accuracy before submitting anything.", tasks: ["Check that all details are accurate and consistent", "Verify the latest requirements on the official GOV.UK website"] },
];
const tasks = taskGroups.flatMap((group) => group.tasks);

function pdfEscape(value: string) {
  return value.normalize("NFKD").replace(/[^\x20-\x7E]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function makeChecklistPdf(checked: boolean[]) {
  const lines: string[] = [];
  const addText = (x: number, y: number, size: number, text: string, font = "F1", color = "0.12 0.22 0.26") => {
    lines.push(`BT / ${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${pdfEscape(text)}) Tj ET`);
  };
  lines.push("0.06 0.17 0.22 rg 0 0 595 842 re f");
  lines.push("0.97 0.96 0.93 rg 34 34 527 774 re f");
  addText(62, 760, 10, "FLYAMOR  /  TRAVEL SOLUTIONS", "F2", "0.22 0.46 0.44");
  addText(62, 714, 27, "UK Visitor Travel Checklist", "F2", "0.06 0.17 0.22");
  addText(62, 690, 10, "TOURISM / VISIT  •  PERSONAL PREPARATION GUIDE", "F2", "0.55 0.45 0.27");
  lines.push("0.85 0.72 0.48 RG 62 674 m 533 674 l S");
  addText(62, 642, 11, "Before you apply", "F2");
  addText(62, 622, 9, "Use this checklist to organise your preparation. Requirements depend on your", "F1", "0.35 0.40 0.41");
  addText(62, 607, 9, "nationality, circumstances and travel purpose. Check the latest official guidance.", "F1", "0.35 0.40 0.41");
  let y = 566;
  tasks.forEach((task, i) => {
    lines.push("0.88 0.88 0.84 RG 62 " + (y - 16) + " 14 14 re S");
    if (checked[i]) {
      lines.push("0.22 0.50 0.46 RG 64 " + (y - 10) + " m 68 " + (y - 14) + " l 75 " + (y - 4) + " l S");
    }
    addText(88, y - 5, 9, task, "F1", "0.15 0.22 0.24");
    lines.push("0.89 0.88 0.84 RG 62 " + (y - 29) + " m 533 " + (y - 29) + " l S");
    y -= 38;
  });
  addText(62, 145, 11, "Important reminders", "F2");
  addText(62, 124, 9, "• Use the official UK government website for current visa routes, fees and forms.", "F1", "0.35 0.40 0.41");
  addText(62, 108, 9, "• Do not rely on this general checklist as a decision on your eligibility.", "F1", "0.35 0.40 0.41");
  addText(62, 92, 9, "• Never submit false information or documents.", "F1", "0.35 0.40 0.41");
  lines.push("0.85 0.72 0.48 RG 62 75 m 533 75 l S");
  addText(62, 57, 8, "FLYAMOR IS AN INDEPENDENT ASSISTANCE SERVICE — NOT A GOVERNMENT AUTHORITY.", "F2", "0.40 0.44 0.43");
  addText(62, 44, 8, "Always verify requirements at gov.uk/check-uk-visa. No visa outcome is guaranteed.", "F1", "0.40 0.44 0.43");

  const stream = lines.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R /PageMode /UseNone >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}\nendstream`,
    "<< /Title (Flyamor UK Visitor Travel Checklist) /Author (Flyamor Travel Solutions) /Subject (UK tourism and visitor visa preparation checklist) /Keywords (Flyamor, UK visitor visa, travel checklist, tourism, visa preparation) /Creator (Flyamor Travel Hub) >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, i) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => { pdf += String(offset).padStart(10, "0") + " 00000 n \n"; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export default function TravelHubChecklist() {
  const [checked, setChecked] = useState<boolean[]>(tasks.map(() => false));
  const [progressLoaded, setProgressLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("flyamor-uk-visitor-checklist-v1");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === tasks.length && parsed.every((item) => typeof item === "boolean")) {
          setChecked(parsed);
        }
      }
    } catch { /* Continue with a fresh checklist if saved data is unavailable. */ }
    setProgressLoaded(true);
  }, []);
  useEffect(() => {
    if (!progressLoaded) return;
    try { window.localStorage.setItem("flyamor-uk-visitor-checklist-v1", JSON.stringify(checked)); }
    catch { /* Checklist remains usable when browser storage is unavailable. */ }
  }, [checked, progressLoaded]);
  const [visaCountry, setVisaCountry] = useState("United Kingdom");
  const [visaPurpose, setVisaPurpose] = useState("Tourism / visiting family or friends");
  const [showReadiness, setShowReadiness] = useState(false);
  const [routeCountry, setRouteCountry] = useState("United Kingdom");
  const [routeNationality, setRouteNationality] = useState("India");
  const [routePurpose, setRoutePurpose] = useState("Tourism / visit");
  const [travelDate, setTravelDate] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timelineDone, setTimelineDone] = useState<boolean[]>([false,false,false,false,false]);
  const [days, setDays] = useState(7);
  const [people, setPeople] = useState(1);
  const [flight, setFlight] = useState(25000);
  const [stay, setStay] = useState(4500);
  const [daily, setDaily] = useState(2500);
  const [extras, setExtras] = useState(8000);
  const [budgetAdvice, setBudgetAdvice] = useState("");
  const [budgetAiLoading, setBudgetAiLoading] = useState(false);
  const [budgetAiError, setBudgetAiError] = useState("");
  const accommodationTotal = stay * days;
  const flightTotal = flight * people;
  const dailyTotal = daily * days * people;
  const budgetTotal = flightTotal + accommodationTotal + dailyTotal + extras;
  async function generateBudgetAdvice() {
    setBudgetAiLoading(true);
    setBudgetAiError("");
    setBudgetAdvice("");
    try {
      const response = await fetch("/api/travel-budget-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ destination: routeCountry, days, travellers: people, flightPerPerson: flight, accommodationPerNight: stay, dailyPerPerson: daily, otherCosts: extras, total: budgetTotal })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI budget assistant is not configured yet.");
      setBudgetAdvice(data.advice);
    } catch (error) {
      setBudgetAiError(error instanceof Error ? error.message : "Could not generate AI advice. Please try again.");
    } finally {
      setBudgetAiLoading(false);
    }
  }
  const officialRoutes: Record<string,string> = {
    "United Kingdom":"https://www.gov.uk/check-uk-visa",
    "United States":"https://travel.state.gov/content/travel/en/us-visas.html",
    "Canada":"https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
    "Australia":"https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder",
    "Schengen Area":"https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en",
    "United Arab Emirates":"https://u.ae/en/information-and-services/visa-and-emirates-id"
  };
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("flyamor-travel-timeline-v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 5 && parsed.every((item) => typeof item === "boolean")) setTimelineDone(parsed);
      }
    } catch { /* Keep a fresh timeline if saved data is unavailable. */ }
  }, []);
  useEffect(() => {
    try { window.localStorage.setItem("flyamor-travel-timeline-v1", JSON.stringify(timelineDone)); }
    catch { /* Timeline remains usable without browser storage. */ }
  }, [timelineDone]);
  const completed = useMemo(() => checked.filter(Boolean).length, [checked]);
  const progress = Math.round((completed / tasks.length) * 100);

  function downloadPdf() {
    const url = URL.createObjectURL(makeChecklistPdf(checked));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Flyamor-UK-Visitor-Travel-Checklist.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="travel-hub-page">
      <header className="travel-hub-header">
        <a href="/" className="travel-hub-brand"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions" /></a>
        <a href="/services" className="travel-hub-back"><ChevronRight size={15}/> Visa guidance</a>
        <a className="site-home-button" href="/" aria-label="Go to homepage"><ChevronRight size={15}/> Home</a>
      </header>
      <section className="travel-hub-hero">
        <div className="travel-hub-kicker"><span/> FLYAMOR VISA RESOURCE CENTRE</div>
        <h1>Prepare with clarity.<br/><em>Travel with confidence.</em></h1>
        <p>Explore visa preparation resources, organise common documents and create a personal preparation checklist. Always confirm the rules for your destination with its official immigration authority.</p>
        <div className="travel-hub-hero-pills"><span><Globe2 size={14}/> Destination guidance</span><span><ListChecks size={14}/> Document preparation</span><span><PlaneTakeoff size={14}/> Travel readiness</span></div>
      </section>
      <section className="visa-readiness-section" aria-labelledby="visa-readiness-title">
        <div className="visa-readiness-heading"><span className="travel-hub-eyebrow">START WITH YOUR TRIP</span><h2 id="visa-readiness-title">Build your visa preparation plan.</h2><p>Select a destination and travel purpose to see a general preparation guide. This tool does not assess eligibility or predict visa decisions.</p></div>
        <div className="visa-readiness-form">
          <label>Destination
            <select value={visaCountry} onChange={(event) => { setVisaCountry(event.target.value); setShowReadiness(false); }}>
              {WORLD_COUNTRIES.map((country) => <option key={country}>{country}</option>)}<option>Schengen Area</option>
            </select>
          </label>
          <label>Purpose of travel
            <select value={visaPurpose} onChange={(event) => { setVisaPurpose(event.target.value); setShowReadiness(false); }}>
              <option>Tourism / visiting family or friends</option><option>Business visit</option><option>Study</option><option>Work</option><option>Transit</option>
            </select>
          </label>
          <button type="button" onClick={() => setShowReadiness(true)}>Create preparation guide <ChevronRight size={16}/></button>
        </div>
        {showReadiness && <div className="visa-readiness-result" aria-live="polite">
          <div><span className="travel-hub-eyebrow">YOUR GENERAL PREPARATION GUIDE</span><h3>{visaCountry} · {visaPurpose}</h3><p>Use these steps as a starting point. The exact route, forms, fees and evidence depend on your nationality and individual circumstances.</p></div>
          <ol><li>Check whether you need a visa, electronic authorisation or another entry permission.</li><li>Open the destination authority's official immigration website and select the correct travel purpose.</li><li>Review passport validity, application steps, current fees and appointment requirements.</li><li>Organise supporting information about your visit, funding, accommodation and travel plans where required.</li><li>Check every detail before submission and keep copies of official confirmations.</li></ol>
          <p className="visa-result-note">This is a preparation guide, not an eligibility decision, legal advice or a guarantee of approval.</p>
          <a href={officialRoutes[visaCountry] ?? `https://www.google.com/search?q=${encodeURIComponent(`${visaCountry} official government immigration visa`)}`} target="_blank" rel="noreferrer">Open official {visaCountry} visa information <ChevronRight size={15}/></a>
        </div>}
      </section>
      <section className="visa-resource-grid" aria-label="Visa preparation resources">
        <article><span><FileText size={19}/></span><h3>Document preparation</h3><p>Common items to review may include a valid passport, application details, photographs and evidence relevant to your travel purpose. The official checklist for your visa category takes priority.</p></article>
        <article><span><ClipboardCheck size={19}/></span><h3>Application process</h3><p>Understand the official application route, form, fee, appointment or biometrics steps and how the authority communicates its decision.</p></article>
        <article><span><PlaneTakeoff size={19}/></span><h3>Before you travel</h3><p>Check entry conditions, transit rules, travel dates and document validity again before departure. A visa does not always guarantee entry.</p></article>
      </section>


      <section className="travel-hub-tools" aria-label="Travel planning tools">
        <div className="travel-hub-tools-heading"><span className="travel-hub-eyebrow">PLAN WITH MORE CLARITY</span><h2>Smart travel planning tools</h2><p>Explore official visa routes, organise your appointment timeline and estimate your trip budget.</p></div>
        <div className="travel-hub-tool-card">
          <div className="travel-hub-tool-title"><span className="travel-hub-tool-icon"><Route size={20}/></span><div><span className="travel-hub-eyebrow">01 · VISA ROUTE FINDER</span><h3>Find official visa information for your trip</h3></div></div>
          <p className="travel-hub-tool-description">Select your passport nationality, destination and purpose to find the relevant official government starting point. The authority’s rules determine the correct route; this tool does not assess eligibility.</p>
          <div className="travel-hub-tool-fields">
            <label>Passport nationality<select value={routeNationality} onChange={e=>setRouteNationality(e.target.value)}><option>India</option><option>United Kingdom</option><option>United States</option><option>Canada</option><option>Australia</option><option>Other nationality</option></select></label>
            <label>Destination<select value={routeCountry} onChange={e=>setRouteCountry(e.target.value)}>{WORLD_COUNTRIES.map((country) => <option key={country}>{country}</option>)}<option>Schengen Area</option></select></label>
            <label>Travel purpose<select value={routePurpose} onChange={e=>setRoutePurpose(e.target.value)}><option>Tourism / visit</option><option>Business visit</option><option>Study</option><option>Work</option><option>Transit</option></select></label>
          </div>
          <div className="travel-hub-route-result"><div><strong>{routeNationality} passport · {routeCountry}</strong><span>{routePurpose} · Confirm the correct category on the official site.</span></div><a href={officialRoutes[routeCountry] ?? `https://www.google.com/search?q=${encodeURIComponent(`${routeCountry} official government immigration visa`)}`} target="_blank" rel="noreferrer">Official guidance <ExternalLink size={14}/></a></div>
        </div>
        <div className="travel-hub-tool-card">
          <div className="travel-hub-tool-title"><span className="travel-hub-tool-icon"><CalendarDays size={20}/></span><div><span className="travel-hub-eyebrow">02 · APPOINTMENT & TRAVEL TIMELINE</span><h3>Build your preparation timeline</h3></div></div>
          <p className="travel-hub-tool-description">Add your dates and tick off each milestone as you complete it.</p>
          <div className="travel-hub-tool-fields travel-hub-date-fields"><label>Intended travel date<input type="date" value={travelDate} onChange={e=>setTravelDate(e.target.value)}/></label><label>Appointment date (if scheduled)<input type="date" value={appointmentDate} onChange={e=>setAppointmentDate(e.target.value)}/></label></div>
          <div className="travel-hub-timeline">{["Check the correct visa route and current official requirements","Complete the official application and review every detail","Book or attend biometrics / appointment if required","Organise travel plans after checking relevant conditions","Recheck entry rules and documents before departure"].map((step,i)=><label className={timelineDone[i]?"is-done":""} key={step}><input type="checkbox" checked={timelineDone[i]} onChange={e=>setTimelineDone(old=>old.map((v,j)=>i===j?e.target.checked:v))}/><span className="travel-hub-timeline-index">{String(i+1).padStart(2,"0")}</span><span>{step}</span></label>)}</div>
          <p className="travel-hub-tool-footnote">{appointmentDate && travelDate && <strong className="travel-hub-date-check">{new Date(appointmentDate+"T00:00:00").toLocaleDateString("en-IN")} appointment · {Math.round((new Date(travelDate+"T00:00:00").getTime()-new Date(appointmentDate+"T00:00:00").getTime())/86400000)} days until intended travel</strong>}<br/>Processing times and appointment availability vary. Dates are planning reminders, not processing-time predictions. Avoid non-refundable bookings based only on estimates.</p>
        </div>
        <div className="travel-hub-tool-card travel-hub-budget-card">
          <div className="travel-hub-tool-title"><span className="travel-hub-tool-icon"><Wallet size={20}/></span><div><span className="travel-hub-eyebrow">03 · SMART TRAVEL BUDGET PLANNER</span><h3>Estimate your trip costs</h3></div><span className="travel-hub-ai-label"><Sparkles size={12}/> SMART INSIGHTS</span></div>
          <p className="travel-hub-tool-description">Enter your estimates in INR. The AI assistant can review your inputs and suggest practical budget considerations. Prices are user-provided estimates, not live quotes.</p>
          <div className="travel-hub-budget-fields">
            <label>Trip length (days)<input type="number" min="1" max="90" value={days} onChange={e=>setDays(Math.min(90,Math.max(1,Number(e.target.value)||1)))}/></label>
            <label>Travellers<input type="number" min="1" max="20" value={people} onChange={e=>setPeople(Math.min(20,Math.max(1,Number(e.target.value)||1)))}/></label>
            <label>Flights per person (₹)<input type="number" min="0" value={flight} onChange={e=>setFlight(Math.max(0,Number(e.target.value)||0))}/></label>
            <label>Accommodation per night · total (₹)<input type="number" min="0" value={stay} onChange={e=>setStay(Math.max(0,Number(e.target.value)||0))}/></label>
            <label>Daily expenses / person (₹)<input type="number" min="0" value={daily} onChange={e=>setDaily(Math.max(0,Number(e.target.value)||0))}/></label>
            <label>Other costs (₹)<input type="number" min="0" value={extras} onChange={e=>setExtras(Math.max(0,Number(e.target.value)||0))}/></label>
          </div>
          <div className="travel-hub-budget-total"><span>Estimated trip budget</span><strong>{budgetTotal.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0})}</strong><small>Flights {flightTotal.toLocaleString("en-IN")} · Accommodation {accommodationTotal.toLocaleString("en-IN")} · Daily spend {dailyTotal.toLocaleString("en-IN")} · Other {extras.toLocaleString("en-IN")}</small></div>
          <button type="button" className="travel-hub-budget-insights-button" onClick={generateBudgetAdvice} disabled={budgetAiLoading}><Sparkles size={15}/>{budgetAiLoading?"Reviewing your budget…":"Ask AI for budget advice"}</button>
          {budgetAiError&&<p className="travel-hub-ai-error" role="alert">{budgetAiError}</p>}{budgetAdvice&&<div className="travel-hub-budget-insights" aria-live="polite"><strong><Sparkles size={14}/> AI budget assistant</strong><p>{budgetAdvice}</p></div>}
          <p className="travel-hub-tool-footnote">Accommodation is treated as one total nightly cost; flights and daily spend are multiplied by traveller count. Estimates exclude any items you do not enter. Actual costs vary by dates, availability and exchange rates.</p>
        </div>
        <div className="travel-hub-tool-card travel-hub-official-updates">
          <div className="travel-hub-tool-title"><span className="travel-hub-tool-icon"><Globe2 size={20}/></span><div><span className="travel-hub-eyebrow">04 · OFFICIAL VISA UPDATES</span><h3>Check requirements at the source</h3></div></div>
          <p className="travel-hub-tool-description">Open official government sources for visa categories, forms, fees and travel advisories. Flyamor does not automatically monitor these pages or verify live changes.</p>
          <div className="travel-hub-official-list">{Object.entries(officialRoutes).map(([country,url])=><a key={country} href={url} target="_blank" rel="noreferrer"><span><strong>{country}</strong><small>Official immigration / visa information</small></span><ExternalLink size={15}/></a>)}<a href="https://travel.state.gov/content/travel/en/international-travel.html" target="_blank" rel="noreferrer"><span><strong>U.S. International Travel Advisories</strong><small>Official travel information and alerts</small></span><ExternalLink size={15}/></a><a href="https://www.gov.uk/foreign-travel-advice" target="_blank" rel="noreferrer"><span><strong>UK Foreign Travel Advice</strong><small>Official country travel advice</small></span><ExternalLink size={15}/></a></div>
          <p className="travel-hub-tool-footnote">Always recheck requirements before applying and before departure. Rules can change.</p>
        </div>
      </section>

      <section className="travel-hub-interview" aria-labelledby="interview-practice-title">
        <div className="travel-hub-interview-heading">
          <span className="travel-hub-eyebrow">PRACTICE BEFORE YOUR APPOINTMENT</span>
          <h2 id="interview-practice-title">Visa interview preparation</h2>
          <p>Practise explaining your plans clearly and truthfully. These are examples of questions a visitor may be asked; an interview is not required for every application and questions vary by case.</p>
        </div>
        <div className="travel-hub-interview-grid">
          <article className="travel-hub-interview-tip">
            <span className="travel-hub-interview-number">01</span>
            <h3>How to prepare</h3>
            <ul>
              <li>Know your travel purpose, intended dates and planned length of stay.</li>
              <li>Be familiar with who is paying for the trip and your accommodation plans.</li>
              <li>Make sure your spoken answers match the information in your application.</li>
              <li>If you do not know an answer, say so honestly rather than guessing.</li>
            </ul>
          </article>
          <div className="travel-hub-interview-questions">
            <h3>Common practice questions</h3>
            <details><summary>1. What is the purpose of your visit to the UK?</summary><p>Explain your real reason for travelling, such as tourism or visiting family. Mention the main activities you genuinely plan to do.</p></details>
            <details><summary>2. How long do you plan to stay?</summary><p>Give your intended dates or approximate duration. Keep the answer consistent with your application and travel plans.</p></details>
            <details><summary>3. Where will you stay during your visit?</summary><p>Describe your actual accommodation plan, such as a hotel or staying with a host. Do not invent a booking or address.</p></details>
            <details><summary>4. Who will pay for your trip?</summary><p>Explain truthfully whether you will fund the visit yourself or receive support from someone else. Be ready to describe the arrangement accurately.</p></details>
            <details><summary>5. What do you do in your home country?</summary><p>Briefly describe your genuine work, studies, family or other commitments. Do not exaggerate or create details.</p></details>
            <details><summary>6. Do you know anyone in the UK?</summary><p>Answer accurately. If you are visiting someone, explain your relationship and the reason for the visit.</p></details>
            <details><summary>7. What places do you plan to visit?</summary><p>Give a simple outline of your real itinerary and the places relevant to your trip. Your plans do not need to sound memorised.</p></details>
            <details><summary>8. When do you intend to return home?</summary><p>State your intended return date and explain your plans after the visit, consistent with the information you have provided.</p></details>
          </div>
        </div>
        <p className="travel-hub-interview-note"><ShieldCheck size={16}/> There are no guaranteed or scripted answers. Never memorise a story, hide relevant facts or provide false information. Follow the instructions from the official visa authority for your own application.</p>
      </section>
      <section className="travel-hub-content" aria-labelledby="checklist-title">
        <div className="travel-hub-card">
          <div className="travel-hub-intro-strip"><ClipboardCheck size={19}/><span>Work through each stage at your own pace. Tick items as you complete them.</span></div>
          <div className="travel-hub-card-head">
            <div>
              <span className="travel-hub-eyebrow">DESTINATION CHECKLIST</span>
              <h2 id="checklist-title">United Kingdom · Tourism / Visit</h2>
              <p>{completed} of {tasks.length} tasks completed · {progress}% complete</p>
            </div>
            <div className="travel-hub-progress-wrap"><div className="travel-hub-progress-ring" role="progressbar" aria-label="Checklist completion" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} style={{ "--progress": progress + "%" } as React.CSSProperties}><span>{progress}%</span></div><span className="travel-hub-progress-caption">{completed === tasks.length ? "All set" : "Your progress"}</span></div>
          </div>
          <div className="travel-hub-sections">
            {taskGroups.map((group) => (
              <section className="travel-hub-task-section" key={group.title}>
                <div className="travel-hub-section-heading"><div><h3>{group.title}</h3><p>{group.intro}</p></div><span>{group.tasks.filter((task) => checked[tasks.indexOf(task)]).length}/{group.tasks.length}</span></div>
                <div className="travel-hub-task-grid">
                  {group.tasks.map((task) => {
                    const index = tasks.indexOf(task);
                    return <label className={checked[index] ? "travel-hub-task is-checked" : "travel-hub-task"} key={task}>
                      <input type="checkbox" checked={checked[index]} onChange={(event) => setChecked((old) => old.map((value, i) => i === index ? event.target.checked : value))}/>
                      <span className="travel-hub-checkbox"><CheckCircle2 size={17}/></span><span>{task}</span>
                    </label>;
                  })}
                </div>
              </section>
            ))}
          </div>
          <div className="travel-hub-download-row">
            <button type="button" className="travel-hub-download" onClick={downloadPdf}><ArrowDownToLine size={17}/> Download progress PDF</button>
            <button type="button" className="travel-hub-reset" onClick={() => setChecked(tasks.map(() => false))}><RotateCcw size={15}/> Reset checklist</button>
            <span><FileCheck2 size={15}/> Progress saves automatically on this device</span>
          </div>
          <p className="travel-hub-disclaimer"><ShieldCheck size={16}/> This is a general preparation checklist, not an official or exhaustive document list. Always confirm current requirements with the relevant authority.</p>
        </div>
        <aside className="travel-hub-help">
          <div><span className="travel-hub-eyebrow">OFFICIAL UK GUIDANCE</span><h3>Check the latest requirements.</h3><p>Visa routes, fees and supporting evidence can change. Use the official UK government service before you apply.</p><a href="https://www.gov.uk/check-uk-visa" target="_blank" rel="noreferrer">Visit GOV.UK <ChevronRight size={15}/></a></div>
        </aside>
      </section>
      <footer className="travel-hub-footer"><a href="/" className="travel-hub-footer-logo"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions"/></a><span>Independent travel and visa-process guidance · No visa outcome is guaranteed.</span><a href="/privacy-policy">Privacy</a></footer>
    </main>
  );
}
