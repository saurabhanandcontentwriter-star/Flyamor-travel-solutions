import type { Metadata } from "next";
import { ArrowUpRight, CircleHelp } from "lucide-react";
import InfoPageShell from "../components/InfoPageShell";
export const metadata: Metadata = { title:"Visa FAQs | Flyamor Visa Assistance", description:"Answers to common questions about visa categories, application preparation, official requirements, privacy and Flyamor's independent assistance." };
const faqs=[
["Does Flyamor guarantee visa approval?","No. Visa applications are assessed and decided only by the relevant government authority. No independent service can guarantee approval, an appointment or a particular outcome."],
["Are visa requirements the same for everyone?","No. Requirements may vary by nationality, destination, visa category, travel purpose and individual circumstances. Always review the latest official instructions."],
["Can Flyamor choose a visa category for me?","We can explain general category information, but the category must match your genuine purpose and circumstances. For complex situations, consult the relevant authority or a qualified immigration professional."],
["What is the difference between USA B1/B2 and F1?","B1/B2 generally relates to eligible temporary business-visitor or tourism purposes. F1 is a student category for eligible academic study. B1/B2 is not a work or student visa. Review the U.S. Department of State's current guidance."],
["Does Flyamor have an embassy connection?","No. Flyamor is an independent assistance service and is not affiliated with any embassy, consulate or government department."],
["Which documents will I need?","The documents depend on the destination, category and your circumstances. Use the official authority's current checklist. Do not rely on a generic list as a final requirement."],
["Can I send passport scans or sensitive information through this website?","Do not submit passport scans, identity documents, passwords, payment-card details or other sensitive information through this website. Use only verified, secure channels when officially required."],
["Can visa rules change after I start preparing?","Yes. Requirements, fees, forms and procedures can change. Check official sources again before submitting your application or travelling."],
["Does Flyamor submit applications or issue visas?","Flyamor provides general information and preparation guidance only. Visa applications are decided by government authorities, and visas are issued only by the relevant authority."]
];
export default function FAQPage(){return <InfoPageShell eyebrow="HELP & INFORMATION" title={<>Questions worth<br/><em>understanding.</em></>} intro="Find straightforward answers to common questions about visa processes, application preparation and Flyamor's independent role." image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1900&q=88" imageAlt="Notebook and pen on a desk for planning and questions">
<section className="route-intro"><span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>Clear answers.<br/><em>Realistic expectations.</em></h2><p>These answers are general information, not legal advice or a decision about an individual application. Always verify current requirements with official authorities.</p></section>
<div className="route-faq-list">{faqs.map(([q,a],i)=><details key={q}><summary><span><small>{String(i+1).padStart(2,"0")}</small>{q}</span><ArrowUpRight size={17}/></summary><p>{a}</p></details>)}</div>
<section className="route-callout"><CircleHelp/><div><h2>Still need destination information?</h2><p>Start with the official government source for the country you plan to visit.</p><a href="/destinations">Browse destinations <ArrowUpRight size={14}/></a></div></section>
</InfoPageShell>}
