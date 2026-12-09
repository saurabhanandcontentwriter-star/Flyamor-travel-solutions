import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Flyamor Visa Assistance | Clear Guidance for Your Visa Journey",
  description: "Explore independent visa-process guidance for the USA, UK, Schengen countries, Canada, Australia, UAE and other destinations with Flyamor Travel Solutions.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <main className="visa-site visa-home-only">
    <div className="visa-announcement">INDEPENDENT VISA PROCESS GUIDANCE <span>·</span> CLEAR INFORMATION, RESPONSIBLE SUPPORT</div>
    <header className="visa-header">
      <a className="visa-wordmark" href="/" aria-label="Flyamor home">FLYAMOR<span>VISA ASSISTANCE</span></a>
      <nav aria-label="Main navigation">
        <a href="/services">Visa services</a>
        <a href="/destinations">Destinations</a>
        <a href="/process">Our process</a>
        <a href="/about">About us</a>
        <a href="/faq">FAQs</a>
      </nav>
      <a className="visa-header-cta" href="/contact">Visa enquiry <ArrowUpRight size={15}/></a>
      <a className="visa-mobile-menu" href="/services" aria-label="Explore visa services"><span>EXPLORE</span><ArrowUpRight size={16}/></a>
    </header>
    <section className="visa-home-hero" aria-labelledby="home-title">
      <div className="visa-home-shade"/>
      <div className="visa-home-content">
        <span className="visa-kicker">YOUR VISA JOURNEY, MADE CLEARER</span>
        <h1 id="home-title">Move forward<br/>with <em>clarity.</em></h1>
        <p>Thoughtful visa-process guidance for international destinations. Understand the requirements, organise your information and prepare for your next step with confidence.</p>
        <div className="visa-hero-actions">
          <a className="visa-btn visa-btn-gold" href="/services">Explore visa services <ArrowUpRight size={16}/></a>
          <a className="visa-hero-link" href="/about">Discover Flyamor <ArrowRight size={15}/></a>
        </div>
      </div>
      <div className="visa-hero-foot"><span>FLYAMOR VISA ASSISTANCE</span><span>INFORMATION · PREPARATION · GUIDANCE</span></div>
      <div className="visa-hero-stamp"><ShieldCheck size={19}/><span>INDEPENDENT<br/>VISA GUIDANCE</span></div>
    </section>
  </main>;
}
