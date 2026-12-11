"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Compass, X, ArrowRight, ArrowLeft, Sparkles, ShieldCheck } from "lucide-react";
const tourSteps=[
 {title:"Welcome to Flyamor",text:"Your starting point for clear, independent visa-process information. Explore the website at your own pace.",href:"/",action:"Back to homepage",icon:"✈"},
 {title:"Explore visa services",text:"See the visa guidance and preparation information available for different travel purposes.",href:"/services",action:"View visa services",icon:"◎"},
 {title:"Discover destinations",text:"Browse destination information and learn which details to confirm with the relevant official authority.",href:"/destinations",action:"Explore destinations",icon:"⌖"},
 {title:"Get in touch",text:"Have a question? Send an enquiry through the contact page or continue with our WhatsApp assistant.",href:"/contact",action:"Visit contact page",icon:"↗"}
];
type Consent="unknown"|"accepted"|"rejected";
export default function CookieConsentAndTour(){
 const [consent,setConsent]=useState<Consent>("unknown");
 const [tourOpen,setTourOpen]=useState(false);
 const [step,setStep]=useState(0);
 useEffect(()=>{const match=document.cookie.match(/(?:^|; )flyamor-cookie-consent=(accepted|rejected)/);if(match)setConsent(match[1] as Consent)},[]);
 function chooseConsent(value:"accepted"|"rejected"){document.cookie=`flyamor-cookie-consent=${value}; Max-Age=15552000; Path=/; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;setConsent(value)}
 const current=tourSteps[step];
 return <>
 {consent==="unknown"&&<aside className="flyamor-cookie-banner" role="dialog" aria-label="Cookie preferences">
  <div className="flyamor-cookie-icon"><Cookie size={22}/></div>
  <div className="flyamor-cookie-copy"><span className="flyamor-cookie-eyebrow">YOUR PRIVACY, YOUR CHOICE</span><strong>Cookies on Flyamor</strong><p>We use essential storage to remember your preferences. No advertising or analytics cookies are activated by this choice. You can accept or reject optional cookies.</p><span className="flyamor-cookie-note"><ShieldCheck size={13}/> Your choice is saved on this device for 6 months.</span></div>
  <div className="flyamor-cookie-actions"><button type="button" className="cookie-reject" onClick={()=>chooseConsent("rejected")}>Reject optional</button><button type="button" className="cookie-accept" onClick={()=>chooseConsent("accepted")}>Accept all</button></div>
 </aside>}
 {!tourOpen&&<button type="button" className="flyamor-tour-launch" onClick={()=>{setStep(0);setTourOpen(true)}} aria-label="Start the Flyamor website tour"><Compass size={17}/><span>Take a tour</span></button>}
 {tourOpen&&<div className="flyamor-tour-backdrop" role="dialog" aria-modal="true" aria-label="Flyamor website tour"><section className="flyamor-tour-card">
  <button type="button" className="flyamor-tour-close" onClick={()=>setTourOpen(false)} aria-label="Close tour"><X size={19}/></button>
  <div className="flyamor-tour-topline"><span><Sparkles size={14}/> FLYAMOR QUICK TOUR</span><span>{String(step+1).padStart(2,"0")} / 04</span></div>
  <div className="flyamor-tour-progress">{tourSteps.map((_,i)=><span key={i} className={i<=step?"active":""}/>)}</div>
  <div className="flyamor-tour-symbol" aria-hidden="true">{current.icon}</div><span className="flyamor-tour-kicker">YOUR JOURNEY STARTS HERE</span><h2>{current.title}</h2><p>{current.text}</p>
  <Link className="flyamor-tour-visit" href={current.href} onClick={()=>setTourOpen(false)}>{current.action}<ArrowRight size={15}/></Link>
  <div className="flyamor-tour-controls"><button type="button" className="tour-skip" onClick={()=>setTourOpen(false)}>Close tour</button><div>{step>0&&<button type="button" className="tour-back" onClick={()=>setStep(v=>v-1)}><ArrowLeft size={15}/> Back</button>}<button type="button" className="tour-next" onClick={()=>step===tourSteps.length-1?setTourOpen(false):setStep(v=>v+1)}>{step===tourSteps.length-1?"Finish":"Next"} <ArrowRight size={15}/></button></div></div>
 </section></div>}
 </>;
}
