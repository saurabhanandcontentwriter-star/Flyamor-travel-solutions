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
  return <div className={`photo ${className}`} style={{ backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=68)` }} />;
}

function Wordmark({ light = false }: { light?: boolean }) {
  return <a className={`wordmark ${light ? "wordmark-light" : ""}`} href="/" aria-label="Flyamor home"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions" /></a>;
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/services">Our services</a><a href="/destinations">Destinations</a><a href="/travel-hub">Travel Hub</a><a href="/about">About us</a><a href="#faqs">FAQs</a>
        </nav>
        <a className="header-cta" href="/contact">Plan your trip <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="/services" aria-label="Jump to services"><Menu /></a>
      </header>

      <section className="hero">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow eyebrow-light"><span /> YOUR JOURNEY, WITH THE RIGHT GUIDANCE</div>
          <h1 className="hero-title-animated"><span>Your visa journey</span><br /><span className="hero-title-second">starts with <em>clarity.</em></span></h1>
          <p>Understand the process, prepare your documents and take the next step towards your international travel plans with thoughtful visa guidance from Flyamor.</p>
          <div className="hero-actions"><a className="button button-gold" href="/visa">Explore visa support <ArrowUpRight size={17} /></a><a className="text-link text-link-light" href="/contact">Talk to our team <ArrowRight size={16} /></a></div>
        </div>
        <div className="hero-modern-panel">
          <span className="hero-panel-kicker">VISA SUPPORT, STEP BY STEP</span>
          <div className="hero-panel-links">
            <a href="/visa">Explore visa guidance <ArrowUpRight size={15}/></a>
            <a href="/travel-hub">Prepare your travel checklist <ArrowUpRight size={15}/></a>
            <a href="/contact">Discuss your travel plans <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="hero-bottom-note"><span className="hero-live-dot"/> INFORMED PREPARATION · THOUGHTFUL SUPPORT</div>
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
        <div className="section-heading"><div><span className="eyebrow">YOUR DOCUMENT CHECK</span><h2>Small details.<br/><em>Important preparation.</em></h2></div><p>Build a sensible preparation routine and verify each requirement against the official instructions for your destination.</p></div>
        <div className="signature-grid">
          <a href="/visa" className="signature-card"><Photo id="photo-1554224155-8d04cb21cd6c"/><span><Check/> Supporting documents</span></a>
          <a href="/visa" className="signature-card"><Photo id="photo-1450101499163-c8848c66ca85"/><span><ShieldCheck/> Application details</span></a>
          <a href="/travel-hub" className="signature-card"><Photo id="photo-1436491865332-7a61a109cc05"/><span><Clock3/> Travel readiness</span></a>
        </div>
      </section>
      <section className="journey-planner visa-planner">
        <div className="journey-planner-copy"><span className="eyebrow eyebrow-light">YOUR VISA PREPARATION STARTS HERE</span><h2>Make your next step<br/><em>a clear one.</em></h2><p>Explore visa guidance, review preparation resources and keep track of the practical details before you submit an application.</p><a className="button button-gold" href="/visa">Explore visa support <ArrowUpRight size={16}/></a></div>
        <div className="journey-planner-art"><Photo id="photo-1450101499163-c8848c66ca85"/><span>PREPARE THOUGHTFULLY<br/>CHECK OFFICIALLY</span></div>
      </section>
      <section className="travel-stories section-wrap">
        <div className="section-heading"><div><span className="eyebrow">VISA KNOW-HOW</span><h2>Better informed.<br/><em>Better prepared.</em></h2></div><p>Use reliable official sources to understand entry rules, application steps and supporting evidence before you travel.</p></div>
        <div className="story-gallery visa-story-gallery"><Photo id="photo-1554224155-8d04cb21cd6c"/><Photo id="photo-1450101499163-c8848c66ca85"/><Photo id="photo-1516321318423-f06f85e504b3"/><Photo id="photo-1436491865332-7a61a109cc05"/></div>
      </section>
      <section className="travel-faq section-wrap" id="faqs">
        <div><span className="eyebrow">FLYAMOR · FREQUENTLY ASKED QUESTIONS</span><h2>Clear answers.<br/><em>Confident journeys.</em></h2><p>Explore common questions about visa preparation, travel planning, documents and getting support from our team.</p><a className="text-link" href="/contact">Still have a question? Talk to us <ArrowRight size={16}/></a></div>
        <div className="travel-faq-list">
          <details><summary>Can Flyamor help me understand the visa application process?</summary><p>Yes. We can provide general guidance on the application process, help you understand common document requirements and point you towards relevant official resources. The exact requirements depend on your destination, nationality and purpose of travel.</p></details>
          <details><summary>Which documents may I need for a visa application?</summary><p>Requirements vary by country and visa category. Common examples include a valid passport, application form, photographs, travel itinerary, accommodation details, financial evidence and supporting documents relevant to your visit. Always check the latest checklist published by the destination country's official immigration authority or embassy.</p></details>
          <details><summary>Does Flyamor guarantee visa approval?</summary><p>No. Visa decisions are made solely by the relevant embassy, consulate or immigration authority. Flyamor can offer preparation guidance, but cannot guarantee approval, processing time or entry into a country.</p></details>
          <details><summary>How early should I start preparing for international travel?</summary><p>Start as early as practical. Check passport validity, visa or electronic travel authorisation requirements, appointment availability and document preparation timelines well before booking non-refundable travel. Official processing times can change.</p></details>
          <details><summary>Can Flyamor help with flights, hotels and itinerary planning too?</summary><p>Yes. You can enquire about flight options, accommodation and trip planning alongside your destination research. Availability, final prices and booking conditions are confirmed separately before any reservation is made.</p></details>
          <details><summary>How can I get a quote or discuss my travel plans?</summary><p>Visit our Contact page and share your destination, approximate dates, number of travellers and the support you need. Our team can review your enquiry and explain the next steps. An enquiry is not a confirmed booking.</p></details>
          <details><summary>Where can I find reliable travel and visa information?</summary><p>Visit the Flyamor Travel Hub for preparation resources, and verify visa, entry and transit rules with the official government or immigration website for your destination before travelling.</p></details>
        </div>
      </section>
      <section className="promise-section">
        <div className="promise-image"><Photo id="photo-1470770841072-f978cf4d019e" /></div>
        <div className="promise-copy"><span className="eyebrow">THE FLYAMOR DIFFERENCE</span><h2>Clear guidance.<br /><em>Careful preparation.</em></h2><p>We help you understand the preparation journey, identify common document categories and find the official sources you should check before applying.</p><ul><li><Check size={16} /> Practical visa preparation guidance</li><li><Check size={16} /> Clear communication at every step</li><li><Check size={16} /> Reminders to verify official requirements</li></ul><a className="button button-dark" href="/visa">Explore visa guidance <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-copy"><span className="eyebrow">LET'S DISCUSS YOUR VISA PLANS</span><h2>Need help<br />with <em>preparation?</em></h2><p>Tell us your destination and the type of visa guidance you are looking for. Our team can follow up to discuss the next steps.</p><div className="contact-points"><span><Mail size={17} /> Share your travel enquiry</span><span><Phone size={17} /> Request a call back</span></div></div>
        <div className="contact-panel"><div className="panel-heading"><span>YOUR JOURNEY STARTS HERE</span><span>01 — 04</span></div><form action="https://formsubmit.co/" method="POST"><label>Your name<input name="name" placeholder="How should we address you?" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><label>What can we help you with?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Visitor visa guidance</option><option>Student visa guidance</option><option>Work visa information</option><option>Document preparation</option><option>Transit visa information</option><option>Other visa enquiry</option></select></label><label>Where would you like to go?<input name="destination" placeholder="Your dream destination" /></label><label>A little more about your plans<textarea name="message" rows={3} placeholder="Travel dates, number of travellers or questions..." /></label><p className="form-note">This enquiry form needs a verified business email and form endpoint configured before it can receive submissions.</p><button className="button button-dark form-button" type="button" disabled>Enquiry form coming soon <ArrowUpRight size={16} /></button></form></div>
      </section>

      <section className="closing-quote"><Photo id="photo-1464822759023-fed622ff2c3b" /><div className="closing-overlay" /><div className="closing-content"><span className="eyebrow eyebrow-light">PREPARE FOR YOUR NEXT DESTINATION</span><h2>Your next journey<br /><em>starts with preparation.</em></h2><a className="button button-gold" href="/visa">Explore visa support <ArrowUpRight size={16} /></a></div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><Wordmark light /><p>Thoughtful travel planning for journeys worth remembering.</p></div><div className="footer-column"><span>EXPLORE</span><a href="/services">Our services</a><a href="/destinations">Destinations</a><a href="/holiday-packages">Holiday packages</a><a href="/travel-hub">Travel Hub</a></div><div className="footer-column"><span>FLYAMOR</span><a href="/about">About us</a><a href="/contact">Contact</a><a href="/contact">Make an enquiry</a><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/privacy-policy">Privacy Policy</a></div><div className="footer-column"><span>GET IN TOUCH</span><p>Business contact details<br />will be added before launch.</p><div className="socials"><a href="/contact" aria-label="Instagram"><Instagram size={17} /></a><a href="/contact" aria-label="Facebook"><Facebook size={17} /></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Flyamor Travel Solutions. All rights reserved.</span><span>DISCOVER. DREAM. DEPART.</span></div></footer>
    </main>
  );
}