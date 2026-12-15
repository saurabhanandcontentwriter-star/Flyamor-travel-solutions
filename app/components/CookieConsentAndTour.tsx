"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, MapPin, CheckCircle2 } from "lucide-react";
const TOUR_SEEN="flyamor-auto-tour-seen";
const tourSteps=[
 {title:"Welcome to Flyamor",text:"Your starting point for clear, independent visa-process information. Take a quick look around and discover what you can do here.",href:"/",action:"Homepage",icon:"✈"},
 {title:"Explore visa services",text:"Browse guidance for different travel purposes and understand the information you may need before applying.",href:"/services",action:"View visa services",icon:"◎"},
 {title:"Discover destinations",text:"Explore destination information and check current requirements with the relevant official authority.",href:"/destinations",action:"Explore destinations",icon:"⌖"},
 {title:"Understand our process",text:"See how to organise your information and prepare for your next steps.",href:"/process",action:"View our process",icon:"✓"},
 {title:"Connect with Flyamor",text:"Have a question? Send an enquiry through our contact page or use the WhatsApp assistant.",href:"/contact",action:"Visit contact page",icon:"↗"}
];
type Consent="unknown"|"accepted"|"rejected";
export default function CookieConsentAndTour(){
 const [consent,setConsent]=useState<Consent>("unknown");
 const [tourOpen,setTourOpen]=useState(false);
 const [step,setStep]=useState(0);
 const [locationStatus,setLocationStatus]=useState("not-requested");
 useEffect(()=>{
  const match=document.cookie.match(/(?:^|; )flyamor-cookie-consent=(accepted|rejected)/);
  if(match)setConsent(match[1] as Consent);
  try{if(!localStorage.getItem(TOUR_SEEN)){const timer=window.setTimeout(()=>{setTourOpen(true);localStorage.setItem(TOUR_SEEN,"yes")},900);return()=>window.clearTimeout(timer)}}catch{}
 },[]);
 function chooseConsent(value:"accepted"|"rejected"){document.cookie=`flyamor-cookie-consent=${value}; Max-Age=15552000; Path=/; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;setConsent(value)}
 function closeTour(){setTourOpen(false)}
 function requestLocation(){
  if(!("geolocation" in navigator)){setLocationStatus("unsupported");return}
  setLocationStatus("loading");
  navigator.geolocation.getCurrentPosition(
   ()=>setLocationStatus("granted"),
   error=>setLocationStatus(error.code===1?"denied":"unavailable"),
   {enableHighAccuracy:false,timeout:10000,maximumAge:300000}
  );
 }
 const current=tourSteps[step];
 return <>
 {consent==="unknown"&&<aside className="flyamor-cookie-banner" role="dialog" aria-label="Cookie preferences">
  <div className="flyamor-cookie-icon"><Cookie size={22}/></div>
  <div className="flyamor-cookie-copy"><span className="flyamor-cookie-eyebrow">YOUR PRIVACY, YOUR CHOICE</span><strong>Cookies on Flyamor</strong><p>We use essential storage to remember your preferences. No advertising or analytics cookies are activated by this choice. You can accept or reject optional cookies.</p><span className="flyamor-cookie-note"><ShieldCheck size={13}/> Your choice is saved on this device for 6 months.</span></div>
  <div className="flyamor-cookie-actions"><button type="button" className="cookie-reject" onClick={()=>chooseConsent("rejected")}>Reject optional</button><button type="button" className="cookie-accept" onClick={()=>chooseConsent("accepted")}>Accept all</button></div>
 </aside>}
 {tourOpen&&<div className="flyamor-tour-backdrop" role="dialog" aria-modal="true" aria-label="Automatic Flyamor website tour"><section className="flyamor-tour-card">
  <button type="button" className="flyamor-tour-close" onClick={closeTour} aria-label="Close tour"><X size={19}/></button>
  <div className="flyamor-tour-topline"><span><Sparkles size={14}/> WELCOME TO FLYAMOR</span><span>{String(step+1).padStart(2,"0")} / 05</span></div>
  <div className="flyamor-tour-progress">{tourSteps.map((_,i)=><span key={i} className={i<=step?"active":""}/>)}</div>
  <div className="flyamor-tour-symbol" aria-hidden="true">{current.icon}</div><span className="flyamor-tour-kicker">YOUR JOURNEY STARTS HERE</span><h2>{current.title}</h2><p>{current.text}</p>
  <Link className="flyamor-tour-visit" href={current.href} onClick={closeTour}>{current.action}<ArrowRight size={15}/></Link>
  {step===4&&<div className="flyamor-location-panel"><div><MapPin size={17}/><span><strong>Find nearby support</strong><small>Optional: share your location to let your browser confirm your area.</small></span></div><button type="button" onClick={requestLocation} disabled={locationStatus==="loading"}>{locationStatus==="loading"?"Checking…":locationStatus==="granted"?"Location allowed": "Share my location"}</button>{locationStatus==="granted"&&<small className="location-success"><CheckCircle2 size={13}/> Permission granted. Your coordinates are not stored or sent to Flyamor.</small>}{locationStatus==="denied"&&<small className="location-error">Location permission was denied. You can continue without it.</small>}{locationStatus==="unavailable"&&<small className="location-error">Location is unavailable right now. You can continue without it.</small>}{locationStatus==="unsupported"&&<small className="location-error">This browser does not support location access.</small>}</div>}
  <div className="flyamor-tour-controls"><button type="button" className="tour-skip" onClick={closeTour}>Skip tour</button><div>{step>0&&<button type="button" className="tour-back" onClick={()=>setStep(v=>v-1)}><ArrowLeft size={15}/> Back</button>}<button type="button" className="tour-next" onClick={()=>step===tourSteps.length-1?closeTour():setStep(v=>v+1)}>{step===tourSteps.length-1?"Finish":"Next"} <ArrowRight size={15}/></button></div></div>
 </section></div>}
 </>;
}
