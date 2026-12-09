import { ArrowRight, ArrowUpRight, ShieldCheck, FileCheck2, Globe2, GraduationCap, Plane, ClipboardCheck, CircleHelp, Mail, Menu } from "lucide-react";

const visaServices = [
  { number: "01", title: "USA B1/B2 Visitor Visa", image: "photo-1485738422979-f5c462d49f74", text: "General information about temporary tourism and permitted business-visitor application steps, supporting information and interview preparation.", icon: ShieldCheck },
  { number: "02", title: "USA F1 Student Visa", image: "photo-1519452635265-7b1fbfd1e4e0", text: "Understand the student visa process, study-related application steps and the role of your school documents.", icon: GraduationCap },
  { number: "03", title: "UK Visa Guidance", image: "photo-1513635269975-59663e0ac1ad", text: "Explore general visitor and other UK visa route information, application steps and official requirement checklists.", icon: Globe2 },
  { number: "04", title: "Schengen Visa Guidance", image: "photo-1511739001486-6bfe10ce785f", text: "Understand short-stay Schengen application basics, destination rules, travel purpose and supporting-document categories.", icon: Plane },
  { number: "05", title: "Canada & Australia", image: "photo-1517935706615-2717063c2225", text: "Get oriented with official visitor and study visa information and the application processes for these destinations.", icon: Globe2 },
  { number: "06", title: "UAE & Other Destinations", image: "photo-1512453979798-5ea266f8880c", text: "Destination-specific process information for the UAE and other countries, subject to current official rules.", icon: FileCheck2 },
];

const destinations = [
  { name: "United States", description: "Explore general information about temporary visitor visa routes such as B1/B2, and student visa guidance such as F1. The correct category depends on your actual purpose and circumstances. Check current instructions with the US Department of State.", link: "https://travel.state.gov/content/travel/en/us-visas.html" },
  { name: "United Kingdom", description: "Learn about UK Standard Visitor visa information and other available immigration routes. Eligibility, supporting evidence and application steps depend on the route you are applying under. Check the official UK government guidance.", link: "https://www.gov.uk/browse/visas-immigration" },
  { name: "Schengen Area", description: "Understand short-stay Schengen visa basics for visits of up to 90 days in any 180-day period, where applicable. The country responsible for your application depends on your main destination and travel plan. Confirm the rules with official EU guidance and the relevant consulate.", link: "https://home-affairs.ec.europa.eu/policies/migration-and-asylum/visa-policy_en" },
  { name: "Canada", description: "Explore official information about visitor visas, study permits and other Canadian immigration pathways. The document or permission you need depends on your nationality, travel purpose and individual situation.", link: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html" },
  { name: "Australia", description: "Review visitor, student and other visa options through the Australian Department of Home Affairs. Visa subclasses, eligibility and evidence requirements vary by purpose and applicant circumstances.", link: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing" },
  { name: "United Arab Emirates", description: "Find general UAE entry-permit and visa information, including visitor-related requirements. Rules may depend on nationality, travel purpose and the relevant UAE authority or airline channel.", link: "https://u.ae/en/information-and-services/visa-and-emirates-id" },
  { name: "New Zealand", description: "Explore visitor and student visa information, including application steps and evidence requirements. The correct visa depends on the purpose and length of your stay.", link: "https://www.immigration.govt.nz/new-zealand-visas" },
  { name: "Asia-Pacific & other destinations", description: "Visa rules differ widely across Asia-Pacific and other regions. Check the destination country's official immigration website or embassy for entry rules, transit requirements and current application instructions before making travel plans.", link: "https://www.iatatravelcentre.com/" }
];
const steps = [
  ["01", "Understand your purpose", "Start with your destination, nationality and genuine reason for travel. The correct visa category depends on your individual circumstances."],
  ["02", "Review official requirements", "Use the relevant government website to check current eligibility rules, forms, fees, supporting documents and appointment instructions."],
  ["03", "Organise your information", "Prepare a personal checklist and make sure all information is accurate, complete and consistent with official instructions."],
  ["04", "Prepare for the next step", "Understand submission and interview procedures where applicable. Only the relevant authority can decide your application."],
];

export default function Home() {
  return <main className="visa-site" id="top">
    <div className="visa-announcement">INDEPENDENT VISA PROCESS GUIDANCE · CLEAR INFORMATION, RESPONSIBLE SUPPORT</div>
    <header className="visa-header">
      <a className="visa-wordmark" href="#top">FLYAMOR<span>VISA ASSISTANCE</span></a>
      <nav aria-label="Main navigation">
        <a href="#services">Visa services</a><a href="#destinations">Destinations</a><a href="#process">Our process</a><a href="#about">About us</a><a href="#faq">FAQs</a>
      </nav>
      <a className="visa-header-cta" href="#contact">Visa enquiry <ArrowUpRight size={15}/></a>
      <a className="visa-mobile-menu" href="#services" aria-label="Jump to visa services"><Menu/></a>
    </header>

    <section className="visa-home-hero">
      <div className="visa-home-shade"/>
      <div className="visa-home-content">
        <span className="visa-kicker">YOUR VISA JOURNEY, MADE CLEARER</span>
        <h1>Move forward<br/>with <em>clarity.</em></h1>
        <p>Understand visa categories, organise your application information and prepare for the next step with clear, destination-focused guidance.</p>
        <div className="visa-hero-actions"><a className="visa-btn visa-btn-gold" href="#services">Explore visa services <ArrowUpRight size={16}/></a><a className="visa-hero-link" href="#process">How the process works <ArrowRight size={15}/></a></div>
      </div>
      <div className="visa-hero-foot"><span>FLYAMOR VISA ASSISTANCE</span><span>INFORMATION · PREPARATION · GUIDANCE</span></div>
    </section>

    <section className="visa-about" id="about">
      <div><span className="visa-kicker">ABOUT FLYAMOR</span><span className="visa-rule"/></div>
      <div><h2>Visa guidance with<br/><em>a human perspective.</em></h2><p>Flyamor Travel Solutions is focused on helping people understand general visa processes and organise the information they may need before applying. Our aim is to make complex steps easier to follow through clear explanations, practical checklists and responsible guidance.</p><p>We are an independent assistance service—not an embassy, consulate, immigration authority or law firm.</p></div>
      <div className="visa-about-mark" role="img" aria-label="Flyamor visa guidance and support"><div><ShieldCheck size={32}/><span>FLYAMOR APPROACH</span><strong>Clear information.<br/>Responsible guidance.</strong></div></div>
    </section>

    <section className="visa-services" id="services">
      <div className="visa-section-head"><div><span className="visa-kicker">HOW WE CAN HELP</span><h2>Visa assistance<br/><em>by destination.</em></h2></div><p>Explore general visa-process information for popular destinations. The right route and requirements depend on your passport, travel purpose and current government rules.</p></div>
      <div className="visa-service-grid">{visaServices.map(({number,title,text,icon:Icon,image})=><article className="visa-service-card" key={number} tabIndex={0} aria-label={`${title}. Focus or hover to see more information.`}><div className="visa-service-card-inner"><div className="visa-service-face visa-service-front"><div className="visa-card-image"><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85`} alt={`${title} destination`} loading="lazy"/></div><div className="visa-card-content"><div className="visa-card-top"><span>{number}</span><Icon size={25}/></div><h3>{title}</h3><p>{text}</p><span className="visa-flip-hint">Hover to discover <ArrowUpRight size={13}/></span></div></div><div className="visa-service-face visa-service-back" style={{backgroundImage:`linear-gradient(180deg,rgba(8,29,39,.15),rgba(8,29,39,.92)),url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=1000&q=85)`}}><span className="visa-back-number">{number} / VISA GUIDANCE</span><Icon size={30}/><h3>{title}</h3><p>{text}</p><a href="#contact">Ask about this visa process <ArrowUpRight size={14}/></a></div></div></article>)}</div>
    </section>

    <section className="visa-destinations" id="destinations">
      <div className="visa-section-head visa-section-head-light"><div><span className="visa-kicker">DESTINATIONS WE COVER</span><h2>One place to start.<br/><em>Many routes to explore.</em></h2></div><p>Visa requirements can change. Always verify the latest application instructions with the official government or immigration authority for your destination.</p></div>
      <div className="visa-destination-list">{destinations.map((destination,i)=><details className="visa-destination-item" key={destination.name}><summary><span className="visa-destination-number">0{i+1}</span><strong>{destination.name}</strong><span className="visa-destination-arrow"><ArrowUpRight size={17}/></span></summary><div className="visa-destination-detail"><p>{destination.description}</p><a href={destination.link} target="_blank" rel="noreferrer">View official visa information <ArrowUpRight size={13}/></a></div></details>)}</div>
    </section>

    <section className="visa-process" id="process">
      <div className="visa-section-head"><div><span className="visa-kicker">A CLEARER WAY TO PREPARE</span><h2>Know the steps.<br/><em>Prepare with care.</em></h2></div><p>Use this as a general orientation. The exact process differs by country and visa category, so follow the official instructions for your application.</p></div>
      <div className="visa-steps">{steps.map(([number,title,text])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </section>

    <section className="visa-usa">
      <div className="visa-usa-image"/>
      <div className="visa-usa-copy"><span className="visa-kicker">UNITED STATES VISA GUIDANCE</span><h2>USA B1/B2<br/>& <em>F1 visa information.</em></h2><div className="visa-usa-item"><ShieldCheck/><div><h3>B1/B2 Visitor Visa</h3><p>General information for eligible temporary tourism and permitted business-visitor purposes. B1/B2 is not a work or student visa.</p></div></div><div className="visa-usa-item"><GraduationCap/><div><h3>F1 Student Visa</h3><p>General information for eligible students planning academic study in the United States, including the role of school-issued documents and official application steps.</p></div></div><a className="visa-btn visa-btn-dark" href="/visa">Explore detailed visa guidance <ArrowUpRight size={16}/></a></div>
    </section>

    <section className="visa-faq" id="faq">
      <div className="visa-section-head"><div><span className="visa-kicker">GOOD TO KNOW</span><h2>Frequently asked<br/><em>questions.</em></h2></div><p>Some important points to understand before beginning a visa application.</p></div>
      <div className="visa-faq-list">
        <article><h3>Does Flyamor guarantee visa approval?</h3><p>No. No independent service can guarantee a visa decision. Applications are assessed by the relevant government authority.</p></article>
        <article><h3>Can you help me choose a visa category?</h3><p>We can explain general category information. Your category must match your actual purpose and circumstances; consult official guidance or a qualified professional when needed.</p></article>
        <article><h3>Are visa requirements the same for everyone?</h3><p>No. Requirements can vary by nationality, destination, visa type, travel purpose and individual circumstances. Always check current official instructions.</p></article>
        <article><h3>Is Flyamor connected to an embassy?</h3><p>No. Flyamor is an independent visa assistance service and is not affiliated with any embassy, consulate or government department.</p></article>
        <article><h3>Should I send my passport or personal documents through this website?</h3><p>No. Do not submit passport scans, identity documents, passwords, payment details or other sensitive information through this website.</p></article>
      </div>
    </section>

    <section className="visa-contact" id="contact"><span className="visa-kicker">START WITH THE RIGHT INFORMATION</span><h2>Have a visa question?<br/><em>Let’s clarify the next step.</em></h2><p>Business contact and secure enquiry details will be published once verified and configured.</p><div className="visa-contact-note"><Mail size={19}/><span>Enquiry facility is being prepared. Please do not send personal identity documents or payment information.</span></div></section>

    <footer className="visa-footer"><a className="visa-wordmark visa-wordmark-light" href="#top">FLYAMOR<span>VISA ASSISTANCE</span></a><p>Independent visa-process information and application-preparation guidance.</p><div><a href="#services">Visa services</a><a href="#destinations">Destinations</a><a href="#faq">FAQs</a><a href="/visa">USA visa guidance</a></div><small>© {new Date().getFullYear()} Flyamor Travel Solutions. All rights reserved.</small><small className="visa-disclaimer">Flyamor is not a government agency or law firm. No visa approval or appointment is guaranteed. Always verify current rules with official authorities.</small></footer>
  </main>;
}
