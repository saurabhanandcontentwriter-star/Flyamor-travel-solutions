import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

const pages: Record<string, {eyebrow:string;title:string;intro:string;items:{title:string;text:string;url?:string}[]}> = {
  services: { eyebrow:"FLYAMOR VISA ASSISTANCE", title:"Visa services", intro:"Explore general visa-process information and application-preparation guidance. The correct visa category and requirements depend on your nationality, travel purpose and individual circumstances.", items:[
    {title:"USA B1/B2 Visitor Visa",text:"General information about temporary tourism and permitted business-visitor application steps, supporting information and interview preparation.",url:"https://travel.state.gov/content/travel/en/us-visas.html"},
    {title:"USA F1 Student Visa",text:"Understand student visa application steps and the role of school-issued documents.",url:"https://travel.state.gov/content/travel/en/us-visas/study.html"},
    {title:"UK Visa Guidance",text:"Explore visitor and other UK visa routes, application steps and official requirements.",url:"https://www.gov.uk/browse/visas-immigration"},
    {title:"Schengen Visa Guidance",text:"Understand short-stay Schengen visa basics, destination rules and supporting-document categories.",url:"https://home-affairs.ec.europa.eu/policies/migration-and-asylum/visa-policy_en"},
    {title:"Canada & Australia",text:"Get oriented with official visitor and study visa information.",url:"https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html"},
    {title:"UAE & Other Destinations",text:"Destination-specific process information subject to current official requirements.",url:"https://u.ae/en/information-and-services/visa-and-emirates-id"}
  ]},
  destinations: {eyebrow:"DESTINATIONS WE COVER",title:"Visa guidance by destination",intro:"Visa requirements change and vary by passport, purpose and circumstances. Select a destination to review official government information.",items:[
    {title:"United States",text:"Visitor and student visa information, including B1/B2 and F1 categories.",url:"https://travel.state.gov/content/travel/en/us-visas.html"},
    {title:"United Kingdom",text:"Visitor and other immigration routes.",url:"https://www.gov.uk/browse/visas-immigration"},
    {title:"Schengen Area",text:"Short-stay visa policy and destination rules.",url:"https://home-affairs.ec.europa.eu/policies/migration-and-asylum/visa-policy_en"},
    {title:"Canada",text:"Visitor visa and study permit information.",url:"https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html"},
    {title:"Australia",text:"Visitor, student and other visa categories.",url:"https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing"},
    {title:"United Arab Emirates",text:"Entry permit and visa information.",url:"https://u.ae/en/information-and-services/visa-and-emirates-id"},
    {title:"New Zealand",text:"Visitor and student visa information.",url:"https://www.immigration.govt.nz/new-zealand-visas"}
  ]},
  process:{eyebrow:"A CLEARER WAY TO PREPARE",title:"Understand the visa process",intro:"Use these general steps as an orientation. The exact process differs by country and visa category; always follow the official instructions.",items:[
    {title:"01 · Understand your purpose",text:"Start with your destination, nationality and genuine reason for travel. The appropriate category depends on your circumstances."},
    {title:"02 · Review official requirements",text:"Check current eligibility rules, forms, fees, supporting documents and appointment instructions on the relevant government website."},
    {title:"03 · Organise your information",text:"Prepare an accurate personal checklist and ensure that all information is complete and consistent."},
    {title:"04 · Prepare for the next step",text:"Understand submission and interview procedures where applicable. Only the relevant authority decides the application."}
  ]},
  about:{eyebrow:"ABOUT FLYAMOR",title:"Visa guidance with a human perspective",intro:"Flyamor Travel Solutions focuses on helping people understand general visa processes and organise information they may need before applying. Our aim is to make complex steps easier to follow through clear explanations, practical checklists and responsible guidance.",items:[
    {title:"Independent assistance",text:"Flyamor is not an embassy, consulate, immigration authority or law firm."},
    {title:"Clear information",text:"We encourage applicants to verify current requirements with the official government authority."},
    {title:"Responsible guidance",text:"No visa approval, appointment or immigration outcome is guaranteed."}
  ]},
  faq:{eyebrow:"GOOD TO KNOW",title:"Frequently asked questions",intro:"Important points to understand before beginning a visa application.",items:[
    {title:"Does Flyamor guarantee visa approval?",text:"No. Applications are assessed and decided by the relevant government authority."},
    {title:"Are visa requirements the same for everyone?",text:"No. Requirements vary by nationality, destination, visa type, purpose and individual circumstances."},
    {title:"Is Flyamor connected to an embassy?",text:"No. Flyamor is an independent assistance service and is not affiliated with a government department."},
    {title:"Should I send passport scans or sensitive documents here?",text:"Do not submit passport scans, identity documents, passwords or payment details through this website."}
  ]},
  contact:{eyebrow:"START WITH THE RIGHT INFORMATION",title:"Visa enquiry",intro:"The secure enquiry facility is being prepared. Please do not send identity documents or payment information through this website.",items:[
    {title:"Before making an enquiry",text:"Confirm your destination, travel purpose and the official visa category information. Business contact details will be published once verified and configured."}
  ]}
};

export default async function SectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  const page=pages[section];
  if(!page) return <main className="visa-route-page"><Link href="/"> <ArrowLeft size={15}/> Back to homepage</Link><h1>Page not found</h1></main>;
  const heroImages: Record<string, string> = { services: "photo-1436491865332-7a61a109cc05", destinations: "photo-1470770841072-f978cf4d019e", process: "photo-1450101499163-c8848c66ca85", about: "photo-1521737711867-e3b97375f902", faq: "photo-1455390582262-044cdead277a", contact: "photo-1521791136064-7986c2920216" };
  return <main className="visa-route-page">
    <header><Link href="/" className="visa-route-logo"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions"/></Link><Link href="/" className="site-home-button"><ArrowLeft size={14}/> Home</Link></header>
    <section className="visa-route-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9,29,39,.91), rgba(9,29,39,.62)), url(https://images.unsplash.com/${heroImages[section] || "photo-1488646953014-85cb44e25828"}?auto=format&fit=crop&w=1800&q=85)` }}><span>{page.eyebrow}</span><h1>{page.title}</h1><p>{page.intro}</p></section>
    <section className="visa-route-grid">{page.items.map((item,i)=><article key={item.title}><span className="visa-route-number">{String(i+1).padStart(2,"0")}</span><h2>{item.title}</h2><p>{item.text}</p>{item.url&&<a href={item.url} target="_blank" rel="noreferrer">Official information <ArrowUpRight size={14}/></a>}</article>)}</section>
    <aside className="visa-route-note"><ShieldCheck size={20}/><p>Flyamor is an independent visa assistance service. Visa decisions are made only by the relevant government authority. Always verify current rules through official sources.</p></aside>
    <footer><Link href="/">Flyamor Visa Assistance</Link><Link href="/services">Visa services</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact</Link></footer>
  </main>;
}
