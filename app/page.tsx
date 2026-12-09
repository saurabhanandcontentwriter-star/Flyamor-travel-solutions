import { ArrowRight, ArrowUpRight, Globe2, Plane, ShieldCheck, Compass, MapPin, Clock3, Check, Instagram, Facebook, Mail, Phone, Menu } from "lucide-react";

const destinations = [
  { name: "The Maldives", country: "Indian Ocean", tag: "Island escapes", image: "photo-1514282401047-d79a71a590e8" },
  { name: "Dubai", country: "United Arab Emirates", tag: "City & culture", image: "photo-1512453979798-5ea266f8880c" },
  { name: "Switzerland", country: "Europe", tag: "Alpine journeys", image: "photo-1531366936337-7c912a4589a7" },
  { name: "Bali", country: "Indonesia", tag: "Slow travel", image: "photo-1537996194471-e657df975ab4" },
];

const services = [
  { number: "01", title: "International visa assistance", description: "Get organised with destination-specific visa information, application checklists and document-preparation guidance for international travel. Requirements vary by nationality, destination and travel purpose.", icon: ShieldCheck },
  { number: "02", title: "USA B1/B2 & F1 visa guidance", description: "Understand the general steps for US visitor and business-visitor (B1/B2) applications or student (F1) visa processes, including application information, document organisation and interview preparation. The US authorities make every visa decision.", icon: ShieldCheck },
  { number: "03", title: "B2B travel agent partnerships", description: "Explore travel coordination support for travel agents, sub-agents, tour operators and corporate teams, including flight, hotel and holiday-package enquiries.", icon: Globe2 },
  { number: "04", title: "Domestic & international holiday packages", description: "Discover customisable holiday ideas for family holidays, couple getaways, group tours, beach breaks, cultural trips and scenic escapes. Itineraries and prices are confirmed after enquiry.", icon: Compass },
  { number: "05", title: "Flight booking assistance", description: "Plan domestic and international air travel by sharing your route, preferred dates and passenger requirements. Flight options, fares and availability are subject to confirmation.", icon: Plane },
  { number: "06", title: "Hotel & accommodation assistance", description: "Explore hotel and accommodation options for leisure trips, family holidays, business travel and group itineraries, based on your destination, budget and preferences.", icon: Globe2 },
];

const packages = [
  { title: "The Dubai Edit", duration: "4 nights · 5 days", price: "Enquire for pricing", image: "photo-1512453979798-5ea266f8880c", label: "City break" },
  { title: "Bali, Unhurried", duration: "5 nights · 6 days", price: "Enquire for pricing", image: "photo-1537996194471-e657df975ab4", label: "Island escape" },
  { title: "Swiss Alpine Escape", duration: "6 nights · 7 days", price: "Enquire for pricing", image: "photo-1531366936337-7c912a4589a7", label: "Scenic journey" },
];

function Photo({ id, className = "" }: { id: string; className?: string }) {
  return <div className={`photo ${className}`} style={{ backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85)` }} />;
}

function Wordmark({ light = false }: { light?: boolean }) {
  return <a className={`wordmark ${light ? "wordmark-light" : ""}`} href="#top" aria-label="Flyamor home">FLYAMOR<span>TRAVEL SOLUTIONS</span></a>;
}

export default function Home() {
  return (
    <main id="top">
      <div className="announcement">Thoughtful journeys. Expert travel assistance. <a href="#contact">Plan with us <ArrowUpRight size={13} /></a></div>
      <header className="site-header">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Our services</a><a href="#destinations">Destinations</a><a href="#packages">Holiday packages</a><a href="#about">About us</a><a href="/visa">Visa assistance</a><a href="/b2b">B2B partnerships</a>
        </nav>
        <a className="header-cta" href="/visa">Visa & B2B support <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="#services" aria-label="Jump to services"><Menu /></a>
      </header>

      <section className="hero">
        <Photo id="photo-1500530855697-b586d89ba3ee" className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow eyebrow-light"><span /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>The world is<br /><em>closer than</em> you think.</h1>
          <p>From the first visa question to the final sunset, we make planning your next journey feel effortless.</p>
          <div className="hero-actions"><a className="button button-gold" href="#contact">Start planning <ArrowUpRight size={17} /></a><a className="text-link text-link-light" href="#destinations">Explore destinations <ArrowRight size={16} /></a></div>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>GO WHERE YOUR CURIOSITY LEADS</span></div>
        <div className="hero-stamp"><Compass size={25} strokeWidth={1.2} /><span>MADE FOR<br />THE JOURNEY</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="intro-label"><span className="eyebrow">ABOUT FLYAMOR · A MORE CONSIDERED WAY TO TRAVEL</span><span className="line" /></div>
        <div className="intro-copy"><h2>About Flyamor.<br />Big journeys begin<br />with <em>small details.</em></h2><p>Travel should open up the world, not overwhelm you with the planning. Flyamor brings visa assistance and travel services together, with thoughtful guidance at every step.</p><a className="text-link" href="#services">Get to know our services <ArrowRight size={16} /></a></div>
        <div className="intro-note"><Globe2 size={27} /><span>Made for curious minds<br />and meaningful journeys.</span></div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading"><div><span className="eyebrow">HOW WE HELP YOU GO FURTHER</span><h2>Everything you need.<br /><em>One thoughtful team.</em></h2></div><p>Whether you know exactly where you’re headed or are still dreaming, we’ll help you take the next step.</p></div>
        <div className="service-grid">{services.map((service) => { const Icon = service.icon; return <a className="service-card" href="#contact" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={25} strokeWidth={1.35} /></div><h3>{service.title}</h3><p>{service.description}</p><span className="circle-arrow"><ArrowUpRight size={17} /></span></a>; })}</div>
      </section>

      <section className="b2b-section section-wrap" id="b2b"><div className="b2b-copy"><span className="eyebrow">FOR THE TRAVEL TRADE</span><h2>Let’s grow<br /><em>together.</em></h2><p>Flyamor welcomes travel agents, tour operators and corporate teams looking for a responsive B2B travel partner. Discuss flight and hotel coordination, holiday packages and visa-documentation support for your clients.</p><a className="button button-dark" href="/b2b">Explore B2B partnerships <ArrowUpRight size={16} /></a></div><div className="b2b-points"><div><span>01</span><h3>Travel agents & sub-agents</h3><p>Enquiry-led support for client itineraries and travel requirements.</p></div><div><span>02</span><h3>Corporate travel desks</h3><p>Coordinate business travel requests and accommodation enquiries.</p></div><div><span>03</span><h3>Tour operators</h3><p>Explore package, flight and hotel collaboration opportunities.</p></div></div></section>

      <section className="destinations-section" id="destinations">
        <div className="section-wrap"><div className="section-heading section-heading-light"><div><span className="eyebrow eyebrow-light">A LITTLE INSPIRATION</span><h2>Somewhere wonderful<br /><em>is waiting.</em></h2></div><p>Four ideas to get your imagination moving. Tell us what kind of journey you have in mind.</p></div>
          <div className="destination-grid">{destinations.map((place, index) => <a className={`destination-card destination-${index + 1}`} href="#contact" key={place.name}><Photo id={place.image} /><div className="destination-overlay" /><div className="destination-info"><span>{place.tag}</span><h3>{place.name}</h3><p><MapPin size={13} /> {place.country}</p></div><span className="destination-arrow"><ArrowUpRight size={19} /></span></a>)}</div>
        </div>
      </section>

      <section className="packages-section section-wrap" id="packages">
        <div className="section-heading"><div><span className="eyebrow">TRAVEL, THOUGHTFULLY PLANNED</span><h2>Find your kind<br />of <em>getaway.</em></h2></div><p>Explore a few journey ideas. Every itinerary can be discussed and tailored to your preferences.</p></div>
        <div className="package-grid">{packages.map((item) => <article className="package-card" key={item.title} tabIndex={0} aria-label={`${item.title} travel package idea`}><div className="package-card-inner"><div className="package-card-face package-card-front"><div className="package-image"><Photo id={item.image} /><span>{item.label}</span></div><div className="package-details"><div className="package-meta"><span><Clock3 size={13} /> {item.duration}</span><span>{item.price}</span></div><h3>{item.title}</h3><span className="flip-hint">Hover or tap to discover <ArrowRight size={13}/></span></div></div><div className="package-card-face package-card-back"><span className="eyebrow">A FLYAMOR JOURNEY IDEA</span><h3>{item.title}</h3><p>Discover a thoughtfully planned {item.label.toLowerCase()} with travel details discussed around your dates, interests and preferences.</p><p className="flip-duration"><Clock3 size={14}/> {item.duration}</p><a href="#contact" className="button button-gold">Enquire about this trip <ArrowUpRight size={15}/></a><span className="flip-back-note">Illustrative package · Final details confirmed after enquiry</span></div></div></article>)}</div>
        <p className="disclaimer">Package ideas are illustrative. Final availability, inclusions and pricing are confirmed after enquiry.</p>
      </section>

      <section className="promise-section">
        <div className="promise-image"><Photo id="photo-1476514525535-07fb3b4ae5f1" /></div>
        <div className="promise-copy"><span className="eyebrow">THE FLYAMOR DIFFERENCE</span><h2>More wonder.<br /><em>Less worry.</em></h2><p>Good travel planning is personal. We start by listening, then help you understand your options so you can make decisions with confidence.</p><ul><li><Check size={16} /> Guidance shaped around your journey</li><li><Check size={16} /> Clear communication at every step</li><li><Check size={16} /> Travel and visa assistance in one place</li></ul><a className="button button-dark" href="#contact">Talk to our team <ArrowUpRight size={16} /></a></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-copy"><span className="eyebrow">LET'S MAKE IT HAPPEN</span><h2>Have a place<br />in <em>mind?</em></h2><p>Tell us a little about the journey you’re dreaming of. Our team can follow up to understand what you need.</p><div className="contact-points"><span><Mail size={17} /> Share your travel enquiry</span><span><Phone size={17} /> Request a call back</span></div></div>
        <div className="contact-panel"><div className="panel-heading"><span>YOUR JOURNEY STARTS HERE</span><span>01 — 04</span></div><form action="https://formsubmit.co/" method="POST"><label>Your name<input name="name" placeholder="How should we address you?" required /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label><label>What can we help you with?<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>General visa assistance</option><option>USA visitor visa (B1/B2) assistance</option><option>USA business visa guidance</option><option>B2B travel partnership</option><option>Holiday package</option><option>Flight enquiry</option><option>Hotel enquiry</option><option>Something else</option></select></label><label>Where would you like to go?<input name="destination" placeholder="Your dream destination" /></label><label>A little more about your plans<textarea name="message" rows={3} placeholder="Travel dates, number of travellers or questions..." /></label><p className="form-note">Enquiries are not being submitted yet. A verified business email, privacy notice and secure form endpoint must be configured before launch. Do not enter passport numbers, identity documents or payment details here.</p><button className="button button-dark form-button" type="button" disabled>Enquiry form not active yet <ArrowUpRight size={16} /></button></form></div>
      </section>


      <section className="section-wrap services-section" aria-labelledby="travel-support-heading">
        <div className="section-heading"><div><span className="eyebrow">YOUR TRAVEL PLANNING RESOURCE</span><h2 id="travel-support-heading">Travel support for<br /><em>every kind of journey.</em></h2></div><p>Flyamor Travel Solutions brings travel planning and documentation guidance together, helping travellers and travel partners understand their options before they set off.</p></div>
        <div className="seo-copy">
          <h3>International travel and visa assistance</h3>
          <p>Planning an overseas trip often involves more than choosing a destination. Travellers may need to understand entry rules, visa categories, application steps, travel dates and supporting documents. Flyamor provides general visa-process information and organised application-preparation assistance for a range of destinations. The exact requirements depend on your passport, destination, reason for travel and current government rules. Always check the relevant official immigration or consular website before applying.</p>
          <h3>USA visitor, business visitor and student visa guidance</h3>
          <p>For travellers considering the United States, Flyamor can explain the general application journey for B1/B2 visitor visas and F1 student visas. B1/B2 is intended for permitted temporary business-visitor or tourism activities; it is not a work or student visa. F1 is the student visa category for eligible academic study. The appropriate category depends on the applicant’s real purpose and circumstances. We do not issue visas, make eligibility decisions or guarantee an appointment or approval.</p>
          <h3>Holiday packages, flights and hotel planning</h3>
          <p>Whether you are considering a relaxing island holiday, a city break, a family vacation, a cultural itinerary or a scenic international tour, share your travel preferences with our team. We can discuss holiday-package ideas, flight enquiries and hotel accommodation requirements. Final itineraries, supplier availability, inclusions, fares and prices are confirmed separately before any booking is made.</p>
          <h3>B2B travel services for agents and businesses</h3>
          <p>Flyamor also welcomes enquiries from travel agents, sub-agents, tour operators and corporate travel teams. Potential areas of collaboration include flight and hotel coordination, holiday-package enquiries and general visa-documentation support. Partnership scope, responsibilities, commercial terms and service timelines must be agreed in writing.</p>
          <h3>Why choose Flyamor Travel Solutions?</h3>
          <p>Our approach is centred on clear communication, practical travel information and support shaped around each enquiry. We aim to help travellers understand the next steps, compare suitable options and organise their plans with greater confidence. We encourage customers to verify important travel and immigration information with official sources and to review all booking details before confirming.</p>
          <h3>Frequently asked questions</h3>
          <div className="seo-faq">
            <h4>Does Flyamor guarantee visa approval?</h4><p>No. Visa decisions are made only by the relevant government authority. Flyamor does not guarantee approval, appointments or processing times.</p>
            <h4>Can Flyamor help with USA B1/B2 and F1 visa processes?</h4><p>We provide general process information and application-preparation guidance. Applicants should confirm the correct category and current instructions through the official US Department of State website.</p>
            <h4>Can I enquire about flights, hotels and holiday packages together?</h4><p>Yes. You can describe your destination, dates and travel preferences in one enquiry. Availability and final pricing are confirmed separately.</p>
            <h4>Does Flyamor work with travel agents?</h4><p>Yes. Travel agents, tour operators and corporate teams can enquire about possible B2B coordination and partnership arrangements.</p>
            <h4>Is Flyamor an embassy or government visa office?</h4><p>No. Flyamor is an independent travel assistance service and is not affiliated with any embassy, consulate or government department.</p>
          </div>
        </div>
      </section>

      <section className="closing-quote"><Photo id="photo-1464822759023-fed622ff2c3b" /><div className="closing-overlay" /><div className="closing-content"><span className="eyebrow eyebrow-light">THE WORLD IS A BIG PLACE</span><h2>Make room for<br /><em>the extraordinary.</em></h2><a className="button button-gold" href="#contact">Let’s plan your journey <ArrowUpRight size={16} /></a></div></section>

      <footer className="footer"><div className="footer-main"><div className="footer-brand"><Wordmark light /><p>Thoughtful travel and visa assistance for journeys worth remembering.</p></div><div className="footer-column"><span>EXPLORE</span><a href="#services">Our services</a><a href="#destinations">Destinations</a><a href="#packages">Holiday packages</a></div><div className="footer-column"><span>FLYAMOR</span><a href="#about">About us</a><a href="#contact">Contact</a><a href="#contact">Make an enquiry</a></div><div className="footer-column"><span>GET IN TOUCH</span><p>Business contact details<br />will be added before launch.</p><div className="socials"><a href="#contact" aria-label="Instagram"><Instagram size={17} /></a><a href="#contact" aria-label="Facebook"><Facebook size={17} /></a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Flyamor Travel Solutions. All rights reserved.</span><span>DISCOVER. DREAM. DEPART.</span></div></footer>
    </main>
  );
}