import { ArrowLeft, ArrowUpRight, Handshake, Plane, Building2 } from "lucide-react";\nimport type { Metadata } from "next";\n\nexport const metadata: Metadata = { title: "B2B Travel Partnerships for Agents & Tour Operators | Flyamor", description: "Connect with Flyamor Travel Solutions for B2B travel support enquiries covering flights, hotels, holiday packages and travel coordination for agents and corporate teams." };

const offers = [
  { icon: Plane, title: "Flights & hotels", text: "Coordinate itinerary and accommodation enquiries for your clients." },
  { icon: Handshake, title: "Agent collaboration", text: "Discuss a clear working process for travel agents, sub-agents and tour operators." },
  { icon: Building2, title: "Corporate travel", text: "Explore support for business travel requests and group requirements." },
];

export default function B2BPage() {
  return <main className="info-page">
    <header className="info-header"><a className="wordmark" href="/">FLYAMOR<span>TRAVEL SOLUTIONS</span></a><a className="text-link" href="/"> <ArrowLeft size={15}/> Back to home</a></header>
    <section className="info-hero"><span className="eyebrow eyebrow-light">FOR THE TRAVEL TRADE</span><h1>A better way<br/>to work <em>together.</em></h1><p>B2B travel support for travel agents, sub-agents, tour operators and corporate teams.</p><a className="button button-gold" href="/#contact">Discuss a partnership <ArrowUpRight size={16}/></a></section>
    <section className="info-content"><span className="eyebrow">B2B TRAVEL SERVICES FOR THE TRADE</span><p>Flyamor Travel Solutions invites travel agents, sub-agents, tour operators and corporate travel teams to discuss potential B2B travel partnerships. Enquiries may cover flight coordination, hotel accommodation, holiday-package planning and general visa-process support. We focus on understanding your workflow and agreeing clear service responsibilities before collaboration begins.</p><span className="eyebrow">PARTNERSHIP SUPPORT</span><h2>Built around<br/><em>your workflow.</em></h2><div className="info-grid">{offers.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
    <div className="info-feature"><Handshake/><div><h2>How collaboration can work</h2><ul><li>Share a general client requirement without sending identity documents</li><li>Confirm service scope, responsibilities and commercial terms in writing</li><li>Agree on timelines, client communication and escalation contacts</li><li>Use secure, approved channels if sensitive documents are ever required</li></ul></div></div>
    <p className="legal-note">Partnerships are subject to verification, written agreements and applicable laws. Do not send passport scans, visa credentials, bank details or other sensitive personal data through this website. Service availability, fees and turnaround times must be confirmed in writing. Flyamor does not guarantee visa outcomes.</p>
    <a className="button button-dark" href="/#contact">Start a B2B enquiry <ArrowUpRight size={16}/></a>
    </section>
    <footer className="info-footer">© {new Date().getFullYear()} Flyamor Travel Solutions · <a href="/visa">Visa assistance</a></footer>
  </main>;
}
