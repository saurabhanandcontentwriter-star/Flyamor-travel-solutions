"use client";
import { useState } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, ArrowLeft, ShieldCheck, GraduationCap, Globe2, Plane, FileCheck2 } from "lucide-react";
import InfoPageShell from "../components/InfoPageShell";
const services=[
{n:"01",title:"USA B1/B2 Visitor Visa",type:"VISITOR VISA",image:"photo-1485738422979-f5c462d49f74",text:"General information for people exploring temporary tourism or permitted business-visitor travel to the United States. B1/B2 is not a work or student visa.",detail:"Understand the broad application journey, DS-160 information, supporting-evidence categories and interview-preparation topics. The correct purpose and eligibility must be assessed against current official instructions.",icon:ShieldCheck,tag:"VISIT · TOURISM · BUSINESS"},
{n:"02",title:"USA F1 Student Visa",type:"STUDENT VISA",image:"photo-1519452635265-7b1fbfd1e4e0",text:"Process information for students planning eligible academic study in the United States.",detail:"Learn about the role of an approved school, Form I-20, SEVIS-related steps, application information and interview preparation. Always follow your school's and the U.S. government's current instructions.",icon:GraduationCap,tag:"STUDY · ACADEMIC PROGRAMS"},
{n:"03",title:"United Kingdom Visa Guidance",type:"UK VISA ROUTES",image:"photo-1513635269975-59663e0ac1ad",text:"Explore general information about the UK Standard Visitor route and other immigration categories.",detail:"Understand the importance of selecting the correct route, reviewing eligibility and preparing evidence relevant to your circumstances. The official UK government website remains the source for current requirements.",icon:Globe2,tag:"VISIT · UK ROUTES"},
{n:"04",title:"Schengen Visa Guidance",type:"SHORT-STAY VISA",image:"photo-1511739001486-6bfe10ce785f",text:"Learn the basics of short-stay travel in the Schengen area and destination-specific application steps.",detail:"Get oriented to travel-purpose information, main-destination rules and common supporting-document categories. Confirm the responsible consulate and current requirements before applying.",icon:Plane,tag:"EUROPE · SHORT STAYS"},
{n:"05",title:"Canada & Australia",type:"VISITOR & STUDY INFORMATION",image:"photo-1517935706615-2717063c2225",text:"Explore official visitor visa and study-permit or student-visa information for Canada and Australia.",detail:"Understand that application pathways, terminology, eligibility and evidence differ between the two countries and depend on the applicant's circumstances.",icon:Globe2,tag:"VISIT · STUDY"},
{n:"06",title:"UAE & Other Destinations",type:"DESTINATION-SPECIFIC",image:"photo-1512453979798-5ea266f8880c",text:"General entry and visa-process information for the UAE and other destinations.",detail:"Review entry, transit and visa rules with the relevant government or immigration authority. Requirements can depend on passport, purpose, duration and travel arrangements.",icon:FileCheck2,tag:"ENTRY · TRANSIT · TRAVEL"}
];
function ServiceFlipCard({service}:{service:typeof services[number]}) {
 const [flipped,setFlipped]=useState(false);
 const Icon=service.icon;
 return <article className={`route-service-card route-service-flip ${flipped?"is-flipped":""}`}>
  <div className="route-flip-inner">
   <div className="route-flip-face route-flip-front">
    <img src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1000&q=85`} alt={`${service.title} destination`} loading="lazy"/>
    <div className="route-service-copy">
     <div className="route-card-meta"><span>{service.n} / {service.type}</span><Icon size={23}/></div>
     <h2>{service.title}</h2><p>{service.text}</p>
     <button type="button" className="route-flip-action" onClick={()=>setFlipped(true)}>Flip for service details <ArrowUpRight size={14}/></button>
    </div>
   </div>
   <div className="route-flip-face route-flip-back">
    <span className="route-flip-back-kicker">{service.n} / FLYAMOR GUIDANCE</span>
    <span className="route-flip-back-icon"><Icon size={25}/></span>
    <h2>{service.title}</h2><span className="route-flip-tag">{service.tag}</span>
    <p>{service.detail}</p>
    <div className="route-flip-back-foot"><span>Check current official requirements before applying.</span><button type="button" className="route-flip-action route-flip-back-action" onClick={()=>setFlipped(false)}><ArrowLeft size={14}/> Back to overview</button></div>
   </div>
  </div>
 </article>
}
export default function ServicesPage(){return <InfoPageShell eyebrow="EXPLORE OUR SERVICES" title={<>Visa guidance,<br/><em>destination by destination.</em></>} intro="Start with clear, practical information about common visa routes. Explore the service areas below and verify the latest requirements with the official authority for your destination." image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1900&q=88" imageAlt="Passenger aircraft flying above clouds at sunset">
<section className="route-intro"><span className="eyebrow">INDEPENDENT APPLICATION-PREPARATION SUPPORT</span><h2>Understand the route.<br/><em>Prepare with care.</em></h2><p>Flyamor provides general visa-process information and application-preparation guidance. We are not an embassy, consulate, immigration authority or law firm. The relevant government authority makes every visa decision.</p></section>
<div className="route-card-grid">{services.map(service=><ServiceFlipCard key={service.n} service={service}/>)}</div>
<section className="route-callout"><ShieldCheck/><div><h2>Important visa information</h2><p>Visa categories are purpose-specific. Do not choose a category only because it appears convenient. Review official eligibility and application instructions before proceeding. No approval or appointment is guaranteed.</p><a href="/destinations">Explore destinations <ArrowUpRight size={14}/></a></div></section>
</InfoPageShell>}
