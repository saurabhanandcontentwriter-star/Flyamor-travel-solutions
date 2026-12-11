"use client";

import { useEffect, useState } from "react";
import { Cookie, Compass, X, ArrowRight, ArrowLeft, MapPin, MessageCircle, Sparkles } from "lucide-react";

const CONSENT_COOKIE = "flyamor-cookie-consent";
const tourSteps = [
  { title: "Welcome to Flyamor", text: "Your starting point for clear, independent visa-process information. Use this quick tour to see where everything is.", target: "header" },
  { title: "Explore visa services", text: "Browse the visa guidance and preparation information available for different travel purposes.", target: "services" },
  { title: "Discover destinations", text: "Find destination-focused information and learn what to verify with the relevant official authority.", target: "destinations" },
  { title: "Your enquiry, your way", text: "Visit the contact page or use the WhatsApp assistant to send your question to the Flyamor team.", target: "contact" },
];

export default function CookieConsentAndTour() {
  const [consent, setConsent] = useState<"unknown" | "accepted" | "rejected">("unknown");
  const [tourOpen, setTourOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const match = document.cookie.match(/(?:^|; )flyamor-cookie-consent=(accepted|rejected)/);
    if (match) setConsent(match[1] as "accepted" | "rejected");
  }, []);

  function chooseConsent(value: "accepted" | "rejected") {
    document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=15552000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    setConsent(value);
  }

  function startTour() {
    setStep(0);
    setTourOpen(true);
  }

  const current = tourSteps[step];

  return <>
    {consent === "unknown" && <aside className="flyamor-cookie-banner" role="dialog" aria-label="Cookie preferences">
      <div className="flyamor-cookie-icon"><Cookie size={21}/></div>
      <div className="flyamor-cookie-copy">
        <strong>Your privacy matters</strong>
        <p>We use essential cookies to help this website work. You can accept or reject optional cookies. Your choice is saved on this device.</p>
        <a href="/privacy">Read our privacy information</a>
      </div>
      <div className="flyamor-cookie-actions">
        <button type="button" className="cookie-reject" onClick={() => chooseConsent("rejected")}>Reject optional</button>
        <button type="button" className="cookie-accept" onClick={() => chooseConsent("accepted")}>Accept all</button>
      </div>
    </aside>}

    {!tourOpen && <button type="button" className="flyamor-tour-launch" onClick={startTour} aria-label="Start website tour">
      <Compass size={17}/><span>Website tour</span>
    </button>}

    {tourOpen && <div className="flyamor-tour-backdrop" role="dialog" aria-modal="true" aria-label="Flyamor website tour">
      <section className="flyamor-tour-card">
        <button type="button" className="flyamor-tour-close" onClick={() => setTourOpen(false)} aria-label="Close tour"><X size={19}/></button>
        <div className="flyamor-tour-symbol"><Sparkles size={22}/></div>
        <span className="flyamor-tour-kicker">FLYAMOR QUICK TOUR · {step + 1} OF {tourSteps.length}</span>
        <div className="flyamor-tour-progress">{tourSteps.map((_, i) => <span key={i} className={i <= step ? "active" : ""}/>)}</div>
        <h2>{current.title}</h2>
        <p>{current.text}</p>
        <div className="flyamor-tour-controls">
          <button type="button" className="tour-skip" onClick={() => setTourOpen(false)}>Skip tour</button>
          <div>
            {step > 0 && <button type="button" className="tour-back" onClick={() => setStep(v => v - 1)}><ArrowLeft size={15}/> Back</button>}
            <button type="button" className="tour-next" onClick={() => step === tourSteps.length - 1 ? setTourOpen(false) : setStep(v => v + 1)}>
              {step === tourSteps.length - 1 ? "Finish tour" : "Next"} <ArrowRight size={15}/>
            </button>
          </div>
        </div>
      </section>
    </div>}
  </>;
}
