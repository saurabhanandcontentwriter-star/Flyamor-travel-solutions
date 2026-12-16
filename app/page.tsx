import { ArrowRight, ArrowUpRight, Globe2, Plane, ShieldCheck, Compass, MapPin, Clock3, Check, Instagram, Facebook, Mail, Phone, Menu, Heart, Mountain, Users } from "lucide-react";

const destinations = [
  { name: "The Maldives", country: "Indian Ocean", tag: "Island escapes", image: "photo-1507525428034-b723cf961d3e" },
  { name: "Dubai", country: "United Arab Emirates", tag: "City & culture", image: "photo-1519501025264-65ba15a82390" },
  { name: "Switzerland", country: "Europe", tag: "Alpine journeys", image: "photo-1464822759023-fed622ff2c3b" },
  { name: "Bali", country: "Indonesia", tag: "Slow travel", image: "photo-1519046904884-53103b34b206" },
];

const services = [
  { number: "01", title: "Travel planning", description: "Thoughtful support to shape your route, timing and travel details.", icon: Compass },
  
  { number: "02", title: "Flights", description: "Share your route and travel dates. Our team can help you explore suitable flight options.", icon: Plane },
  { number: "03", title: "Hotels & stays", description: "Find a stay that fits your itinerary, preferences and travel style.", icon: Globe2 },
];

const packages = [
  { title: "The Dubai Edit", duration: "4 nights · 5 days", price: "Enquire for pricing", image: "photo-1519501025264-65ba15a82390", label: "City break" },
  { title: "Bali, Unhurried", duration: "5 nights · 6 days", price: "Enquire for pricing", image: "photo-1519046904884-53103b34b206", label: "Island escape" },
  { title: "Swiss Alpine Escape", duration: "6 nights · 7 days", price: "Enquire for pricing", image: "photo-1464822759023-fed622ff2c3b", label: "Scenic journey" },
];

function Photo({ id, className = "" }: { id: string; className?: string }) {
  return <div className={`photo ${className}`} style={{ backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85)` }} />;
}

function Wordmark({ light = false }: { light?: boolean }) {
  return <a className={`wordmark ${light ? "wordmark-light" : ""}`} href="/" aria-label="Flyamor home"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions" /></a>;
}

export default function Home() {
  return (
    <main id="top">
      <div className="announcement">Thoughtful journeys. Expert travel assistance. <a href="/contact">Plan with us <ArrowUpRight size={13} /></a></div>
      <header className="site-header">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/services">Our services</a><a href="/destinations">Destinations</a><a href="/travel-hub">Travel Hub</a><a href="/about">About us</a>
        </nav>
        <a className="header-cta" href="/contact">Plan your trip <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="/services" aria-label="Jump to services"><Menu /></a>
      </header>

      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1800&q=85" aria-label="Scenic travel video"><source src="https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4" type="video/mp4" /></video>
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow eyebrow-light"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>The world is<br /><em>closer than</em> you think.</h1>
          <p>From the first spark of inspiration to the moments you bring home, we make planning your next journey feel effortless.</p>
          <div className="hero-actions"><a className="button button-gold" href="/contact">Start planning <ArrowUpRight size={17} /></a><a className="text-link text-link-light" href="/destinations">Explore destinations <ArrowRight size={16} /></a></div>
        </div>
        <div className="hero-modern-panel">
          <span className="hero-panel-kicker">YOUR JOURNEY STARTS HERE</span>
          <div className="hero-panel-links">
            <a href="/destinations">Discover destinations <ArrowUpRight size={15}/></a>
            <a href="/services">Explore travel services <ArrowUpRight size={15}/></a>
            <a href="/travel-hub">Travel inspiration & tips <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="hero-bottom-note"><span className="hero-live-dot"/> PERSONAL TRAVEL PLANNING, MADE CLEARER</div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="intro-label"><span className="eyebrow">A MORE CONSIDERED WAY TO TRAVEL</span><span className="line" /></div>
        <div className="intro-copy"><h2>Big journeys begin<br />with <em>small details.</em></h2><p>Travel should open up the world, not overwhelm you with the planning. Flyamor brings thoughtful travel planning and helpful support together, with care at every step.</p><a className="text-link" href="/services">Get to know our services <ArrowRight size={16} /></a></div>
        <div className="intro-note"><Globe2 size={27} /><span>Made for curious minds<br />and meaningful journeys.</span></div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading"><div><span className="eyebrow">HOW WE HELP YOU GO FURTHER</span><h2>Everything you need.<br /><em>One thoughtful team.</em></h2></div><p>From finding inspiration to shaping the details, we help make every journey feel considered.</p></div>
        <div className="service-grid">{services.map((service) => { const Icon = service.icon; return <a className="service-card" href="/contact" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={25} strokeWidth={1.35} /></div><h3>{service.title}</h3><p>{service.description}</p><span className="circle-arrow"><ArrowUpRight size={17} /></span></a>; })}</div>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-wrap"><div className="section-heading section-heading-light"><div><span className="eyebrow eyebrow-light">A LITTLE INSPIRATION</span><h2>Somewhere wonderful<br /><em>is waiting.</em></h2></div><p>Four ideas to get your imagination moving. Tell us what kind of journey you have in mind.</p></div>
          <div className="destination-grid">{destinations.map((place, index) => <a className={`destination-card destination-${index + 1}`} href="/contact" key={place.name}><Photo id={place.image} /><div className="destination-overlay" /><div className="destination-info"><span>{place.tag}</span><h3>{place.name}</h3><p><MapPin size={13} /> {place.country}</p></div><span className="destination-arrow"><ArrowUpRight size={19} /></span></a>)}</div>
        </div>
      </section>

      <section className="signature-section section-wrap">
        <div className="section-heading"><div><span className="eyebrow">TRAVEL YOUR WAY</span><h2>Experiences for<br/><em>every kind of explorer.</em></h2></div><p>From slow escapes to big adventures, discover the kind of journey that feels right for you.</p></div>
        <div className="signature-grid">
          <a href="/destinations" className="signature-card"><Photo id="photo-1470252649378-9c29740c9fa8"/><span><Heart/> Romantic escapes</span></a>
          <a href="/destinations" className="signature-card"><Photo id="photo-1464822759023-fed622ff2c3b"/><span><Mountain/> Adventure & nature</span></a>
          <a href="/destinations" className="signature-card"><Photo id="photo-1511895426328-dc8714191300"/><span><Users/> Family journeys</span></a>
        </div>
      </section>
      <section className="journey-planner">
        <div className="journey-planner-copy"><span className="eyebrow eyebrow-light">YOUR NEXT CHAPTER</span><h2>Where will your<br/><em>story take you?</em></h2><p>Have a destination in mind—or just a feeling you want your next trip to bring? Start with a conversation and shape the details from there.</p><a className="button button-gold" href="/contact">Start your journey <ArrowUpRight size={16}/></a></div>
        <div className="journey-planner-art"><Photo id="photo-1500534623283-312aade485b7"/><span>COLLECT MOMENTS<br/>NOT JUST MILES</span></div>
      </section>
      <section className="travel-stories section-wrap">
        <div className="section-heading"><div><span className="eyebrow">NOTES FROM THE WORLD</span><h2>Little moments.<br/><em>Big memories.</em></h2></div><p>A visual collection to spark your next travel idea.</p></div>
        <div className="story-gallery"><Photo id="photo-1494783367193-149034c05e8f"/><Photo id="photo-1500534623283-312aade485b7"/><Photo id="photo-1518837695005-2083093ee35b"/><Photo id="photo-1469474968028-56623f02e42e"/></div>
      </section>
      <section className="travel-faq section-wrap">
        <div><span className="eyebrow">A FEW USEFUL ANSWERS</span><h2>Good to know<br/><em>before you go.</em></h2><p>Some quick answers to help you get started.</p></div>
        <div className="travel-faq-list">
          <details><summary>Can you help me plan a trip if I only have an idea?</summary><p>Yes. Share the kind of experience, destination ideas and approximate dates you have in mind. Our team can help you explore next steps.</p></details>
          <details><summary>Can I ask about flights and accommodation?</summary><p>Yes. Send your route, dates and preferences through our enquiry page. Availability and pricing are confirmed individually.</p></details>
          <details><summary>Where can I find travel preparation tips?</summary><p>Visit the Travel Hub for useful planning information and checklist resources.</p></details>
          <details><summary>How do I speak with the Flyamor team?</summary><p>Use the Contact page or the WhatsApp link to send an enquiry to our team.</p></details>
        </div>
      </section>
      <section className="promise-section">
        <div className="promise-image"><Photo id="photo-1500534623283-312aade485b7" /></div>
        <div className="promise-copy"><span className="eyebrow">THE FLYAMOR DIFFERENCE</span><h2>More wonder.<br /><em>Less worry.</em></h2><p>Good travel planning is personal. We start by listening, then help you understand your options so you can make decisions with confidence.</p><ul><li><Check size={16} /> Guidance shaped around your journey</li><li><Check size={16} /> Clear communication at every step</li><li><Check size={16} /> Thoughtful support throughout your journey</li></ul><a className="button button-dark" href="/contact">Talk to our team <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-copy"><span className="eyebrow">LET'S MAKE IT HAPPEN</span><h2>Have a place<br />in <em>mind?</em></h2><p>Tell us a little about the journey you’re dreaming of. Our team can follow up to understand what you need.</p><div className="contact-points"><span><Mail size={17} /> Share your travel enquiry</span><span><Phone size={17} /> Request a call back</span></div></div>
        <div className="contact-panel"><div className="panel-heading"><span>YOUR JOURNEY STARTS HERE</span><span>01 — 04</span></div><form action="https://formsubmit.co/" method="POST"><label>Your name<input name="name" placeholder="How should we address you?" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><label>What can we help you with?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Travel planning</option><option>Destination advice</option><option>Flight enquiry</option><option>Hotel enquiry</option><option>Something else</option></select></label><label>Where would you like to go?<input name="destination" placeholder="Your dream destination" /></label><label>A little more about your plans<textarea name="message" rows={3} placeholder="Travel dates, number of travellers or questions..." /></label><p className="form-note">This enquiry form needs a verified business email and form endpoint configured before it can receive submissions.</p><button className="button button-dark form-button" type="button" disabled>Enquiry form coming soon <ArrowUpRight size={16} /></button></form></div>
      </section>

      <section className="closing-quote"><Photo id="photo-1464822759023-fed622ff2c3b" /><div className="closing-overlay" /><div className="closing-content"><span className="eyebrow eyebrow-light">THE WORLD IS A BIG PLACE</span><h2>Make room for<br /><em>the extraordinary.</em></h2><a className="button button-gold" href="/contact">Let’s plan your journey <ArrowUpRight size={16} /></a></div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><Wordmark light /><p>Thoughtful travel planning for journeys worth remembering.</p></div><div className="footer-column"><span>EXPLORE</span><a href="/services">Our services</a><a href="/destinations">Destinations</a><a href="/holiday-packages">Holiday packages</a><a href="/travel-hub">Travel Hub</a></div><div className="footer-column"><span>FLYAMOR</span><a href="/about">About us</a><a href="/contact">Contact</a><a href="/contact">Make an enquiry</a><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/privacy-policy">Privacy Policy</a></div><div className="footer-column"><span>GET IN TOUCH</span><p>Business contact details<br />will be added before launch.</p><div className="socials"><a href="/contact" aria-label="Instagram"><Instagram size={17} /></a><a href="/contact" aria-label="Facebook"><Facebook size={17} /></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Flyamor Travel Solutions. All rights reserved.</span><span>DISCOVER. DREAM. DEPART.</span></div></footer>
    </main>
  );
}