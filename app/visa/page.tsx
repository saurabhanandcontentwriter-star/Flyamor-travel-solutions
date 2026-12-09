import { ArrowLeft, ArrowUpRight, ShieldCheck, FileCheck2, Globe2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "International Visa Assistance | USA B1/B2 & F1 Guidance | Flyamor", description: "Explore general visa-process guidance for the USA, UK, Schengen, UAE, Canada, Australia and more. Flyamor helps organise application information; visa decisions remain with authorities." };

const regions = ["United States", "United Kingdom", "Schengen Area", "United Arab Emirates", "Canada", "Australia & New Zealand", "Asia-Pacific and other destinations"];

export default function VisaPage() {
  return <main className="info-page">
    <header className="info-header"><a className="wordmark" href="/">FLYAMOR<span>TRAVEL SOLUTIONS</span></a><a className="text-link" href="/"> <ArrowLeft size={15}/> Back to home</a></header>
    <section className="info-hero"><span className="eyebrow eyebrow-light">TRAVEL DOCUMENTATION SUPPORT</span><h1>Visa guidance,<br/><em>with clarity.</em></h1><p>Understand the process, organise your checklist and prepare your application information with structured assistance.</p><a className="button button-gold" href="/#contact">Make an enquiry <ArrowUpRight size={16}/></a></section>
    <section className="info-content"><span className="eyebrow">INTERNATIONAL VISA PROCESS GUIDANCE</span><p>Looking for international visa assistance? Flyamor Travel Solutions helps travellers understand general visa application steps, destination-specific checklists and document organisation for trips abroad. Requirements differ by nationality, purpose of travel and destination, and can change. Confirm the latest instructions with the official immigration authority or embassy before submitting an application.</p><span className="eyebrow">DESTINATIONS WE CAN DISCUSS</span><h2>One starting point<br/><em>for many journeys.</em></h2><div className="info-grid">{regions.map((r)=><article key={r}><Globe2/><h3>{r}</h3><p>Destination-specific information and application-preparation support, subject to current official requirements.</p></article>)}<div className="visa-grid-image" role="img" aria-label="Scenic mountain destination viewed during a journey"><div className="visa-grid-image-copy"><span>THE WORLD IS OPEN</span><h3>Your next destination<br/><em>is waiting.</em></h3><p>Thoughtful guidance for journeys near and far.</p></div></div></div>
    <div className="info-feature"><ShieldCheck/><div><h2>USA visa assistance</h2><p><strong>B1/B2 visitor visas:</strong> general guidance for eligible business-visitor and tourism purposes, including understanding application steps and preparing for an interview.</p><p><strong>F1 student visa:</strong> process information and document-organisation guidance for students applying to study in the United States.</p><p>Visa category selection depends on the traveller’s actual purpose and circumstances. Flyamor does not decide eligibility or issue visas.</p></div></div>
    <div className="info-feature"><FileCheck2/><div><h2>What our assistance can include</h2><ul><li>General destination requirement checklists</li><li>Application-step and appointment-process explanations</li><li>Document organisation and completeness review</li><li>General interview-preparation information</li></ul></div></div>
    <p className="legal-note">Important: Flyamor is an independent travel assistance service, not an embassy, consulate or government agency. We do not guarantee appointments, visa approval or processing times. Final decisions are made only by the relevant government authority. Always verify current rules on official government websites. Never submit false or altered information.</p>
    <a className="button button-dark" href="/#contact">Ask about visa assistance <ArrowUpRight size={16}/></a>
    </section>
    <footer className="info-footer">© {new Date().getFullYear()} Flyamor Travel Solutions · <a href="/#services">Visa services</a></footer>
  </main>;
}
