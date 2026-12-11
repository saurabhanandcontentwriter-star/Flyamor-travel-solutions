import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Globe2, ClipboardCheck, Compass, Plane } from "lucide-react";
import LaunchCountdown from "./components/LaunchCountdown";

export const metadata: Metadata = {
  title: "Flyamor Visa Assistance | Clear Guidance for Your Visa Journey",
  description: "Explore independent visa-process guidance for the USA, UK, Schengen countries, Canada, Australia, UAE and other destinations with Flyamor Travel Solutions.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <LaunchCountdown><main className="visa-site home-modern">
    <header className="visa-header home-modern-header">
      <a className="visa-logo-link" href="/" aria-label="Flyamor Visa Consultancy home"><img src="/flyamor-logo.svg" alt="Flyamor Visa Consultancy" /></a>
      <nav aria-label="Main navigation"><a href="/services">Visa services</a><a href="/destinations">Destinations</a><a href="/process">Our process</a><a href="/about">About us</a><a href="/faq">FAQs</a><a href="/contact">Contact</a></nav>
      <a className="visa-header-cta" href="/contact">Visa enquiry <ArrowUpRight size={15}/></a>
      <a className="visa-mobile-menu" href="/services" aria-label="Explore visa services"><span>EXPLORE</span><ArrowUpRight size={16}/></a>
    </header>
    <section className="visa-home-hero home-modern-hero" aria-labelledby="home-title">
      <div className="visa-home-shade"/><div className="home-modern-glow"/><div className="home-hero-motion" aria-hidden="true"><span className="home-orbit home-orbit-one"/><span className="home-orbit home-orbit-two"/><span className="home-flight-path"/><span className="home-flight-plane"><Plane size={24}/></span><span className="home-motion-star home-motion-star-one"/><span className="home-motion-star home-motion-star-two"/></div>
      <div className="visa-home-content home-modern-content">
        <span className="visa-kicker"><span className="home-kicker-dot"/> YOUR VISA JOURNEY, MADE CLEARER</span>
        <h1 id="home-title">A world of possibilities.<br/><em>A clearer way forward.</em></h1>
        <p>Thoughtful visa-process guidance for international destinations. Understand the requirements, organise your information and prepare for your next step with confidence.</p>
        <div className="visa-hero-actions"><a className="visa-btn visa-btn-gold home-primary-btn" href="/services">Explore visa services <ArrowUpRight size={16}/></a><a className="visa-hero-link" href="/about">Discover Flyamor <ArrowRight size={15}/></a></div>
        <div className="home-hero-proof"><ShieldCheck size={16}/><span>Independent guidance</span><i/><span>Official-source first</span></div>
      </div>
      <aside className="home-floating-card" aria-label="Visa preparation overview">
        <div className="home-card-top"><span className="home-card-icon"><Globe2 size={18}/></span><span>YOUR NEXT CHAPTER</span></div>
        <h2>Make every step<br/><em>feel more certain.</em></h2><p>Start with the right information for your destination.</p>
        <div className="home-card-divider"/><a href="/destinations"><span>Explore destinations</span><ArrowUpRight size={16}/></a><div className="home-card-orbit" aria-hidden="true"/>
      </aside>
      <div className="visa-hero-foot"><span>FLYAMOR VISA ASSISTANCE</span><span>INFORMATION · PREPARATION · GUIDANCE</span></div>
    </section>
    <section className="home-trust-strip" aria-label="Our approach">
      <div><span className="home-trust-icon"><Compass size={19}/></span><p><strong>Clear direction</strong><small>Understand the process</small></p></div>
      <div><span className="home-trust-icon"><ClipboardCheck size={19}/></span><p><strong>Thoughtful preparation</strong><small>Organise your information</small></p></div>
      <div><span className="home-trust-icon"><ShieldCheck size={19}/></span><p><strong>Responsible guidance</strong><small>Verify official requirements</small></p></div>
    </section>
    <section className="home-destinations">
      <div className="home-section-heading"><div><span className="home-section-eyebrow">WHERE WOULD YOU LIKE TO GO?</span><h2>Explore your next <em>destination.</em></h2></div><a href="/destinations">View all destinations <ArrowUpRight size={15}/></a></div>
      <div className="home-destination-grid">
        <a href="/destinations" className="home-destination-card home-destination-us"><span>01 / NORTH AMERICA</span><strong>United States</strong><small>Visitor & student visa information <ArrowUpRight size={14}/></small></a>
        <a href="/destinations" className="home-destination-card home-destination-uk"><span>02 / EUROPE</span><strong>United Kingdom</strong><small>Explore visa routes <ArrowUpRight size={14}/></small></a>
        <a href="/destinations" className="home-destination-card home-destination-eu"><span>03 / EUROPE</span><strong>Schengen Area</strong><small>Understand short-stay guidance <ArrowUpRight size={14}/></small></a>
        <a href="/destinations" className="home-destination-card home-destination-ca"><span>04 / MORE TO EXPLORE</span><strong>Canada & beyond</strong><small>Discover more destinations <ArrowUpRight size={14}/></small></a>
      </div>
    </section>
    <section className="home-purpose">
      <div className="home-purpose-heading"><span className="home-section-eyebrow">START WITH YOUR REASON TO TRAVEL</span><h2>Every journey has a <em>purpose.</em></h2><p>Whether you are planning a holiday, considering studies overseas or travelling for a professional opportunity, begin by understanding the visa category that matches your plans.</p></div>
      <div className="home-purpose-grid">
        <article className="home-purpose-card home-purpose-tourism"><div><span>01 / LEISURE & VISITS</span><h3>Explore somewhere new.</h3><p>Learn about visitor routes, short stays, travel plans and the information commonly involved in preparing for a trip.</p><a href="/services">Visitor visa guidance <ArrowUpRight size={14}/></a></div></article>
        <article className="home-purpose-card home-purpose-study"><div><span>02 / EDUCATION</span><h3>Take your learning further.</h3><p>Understand where to find student visa information, institution-related requirements and the steps to review before applying.</p><a href="/services">Student visa guidance <ArrowUpRight size={14}/></a></div></article>
        <article className="home-purpose-card home-purpose-work"><div><span>03 / WORK & BUSINESS</span><h3>Make room for opportunity.</h3><p>Explore general work and business travel pathways, and check the eligibility rules published by the destination authority.</p><a href="/services">Explore visa services <ArrowUpRight size={14}/></a></div></article>
      </div>
    </section>
    <section className="home-featured-journey">
      <div className="home-featured-photo" role="img" aria-label="Airplane wing above clouds at sunset"/>
      <div className="home-featured-copy"><span className="home-section-eyebrow">BE INFORMED BEFORE YOU APPLY</span><h2>Good preparation begins with <em>good information.</em></h2><p>Visa rules, document lists, fees and processing arrangements can change. Use Flyamor as a starting point to understand the process, then confirm the latest details on the official immigration or embassy website before taking action.</p><div className="home-featured-points"><span><ShieldCheck size={16}/> Check official requirements</span><span><Globe2 size={16}/> Review destination-specific rules</span><span><ClipboardCheck size={16}/> Keep your information organised</span></div><a href="/faq">Read common questions <ArrowUpRight size={15}/></a></div>
    </section>
    <section className="home-approach">
      <div><span className="home-section-eyebrow">A SIMPLE PLACE TO START</span><h2>Clarity at every<br/><em>step of the journey.</em></h2><p>Visa requirements can feel complex. We make the general process easier to understand, while keeping official information at the centre of every decision.</p><a href="/process">Discover our process <ArrowUpRight size={15}/></a></div>
      <div className="home-approach-steps">
        <Link className="home-approach-step" href="/destinations" prefetch><span>01</span><div><h3>Understand your route</h3><p>Explore the visa category and destination information relevant to your travel purpose.</p></div><ArrowUpRight size={17}/></Link>
        <Link className="home-approach-step" href="/process" prefetch><span>02</span><div><h3>Organise your information</h3><p>Build a clear picture of the application steps and information you may need.</p></div><ArrowUpRight size={17}/></Link>
        <Link className="home-approach-step" href="/faq" prefetch><span>03</span><div><h3>Verify before you apply</h3><p>Check current forms, fees and requirements with the relevant official authority.</p></div><ArrowUpRight size={17}/></Link>
      </div>
    </section>
    <footer className="home-modern-footer">
      <a className="flyamor-brand-logo home-footer-logo" href="/" aria-label="Flyamor homepage"><img src="/flyamor-logo.svg" alt="Flyamor Travel Solutions" /></a>
      <p>Independent visa-process information and application-preparation guidance.</p>
      <div><a href="/services">Services</a><a href="/destinations">Destinations</a><a href="/about">About</a><a href="/faq">FAQs</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms-and-conditions">Terms</a></div>
      <small>Flyamor is not a government agency or law firm. Visa decisions are made only by the relevant authorities. No approval is guaranteed.</small>
    </footer>
  </main></LaunchCountdown>;
}
