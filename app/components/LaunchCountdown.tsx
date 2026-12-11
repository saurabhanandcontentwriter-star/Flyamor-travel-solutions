"use client";

import { useEffect, useState } from "react";

const DURATION = 60;

export default function LaunchCountdown({ children }: { children: React.ReactNode }) {
  const [seconds, setSeconds] = useState(DURATION);
  const [phase, setPhase] = useState<"countdown" | "celebrate" | "closed">("countdown");

  useEffect(() => {
    try {
      if (window.localStorage.getItem("flyamor-launch-seen") === "yes") {
        setPhase("closed");
        return;
      }
    } catch {}
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, DURATION - Math.floor((Date.now() - startedAt) / 1000));
      setSeconds(remaining);
      if (remaining === 0) {
        window.clearInterval(timer);
        setPhase("celebrate");
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (phase !== "celebrate") return;
    const finish = window.setTimeout(() => {
      try { window.localStorage.setItem("flyamor-launch-seen", "yes"); } catch {}
      setPhase("closed");
    }, 4200);
    return () => window.clearTimeout(finish);
  }, [phase]);

  function skip() {
    try { window.localStorage.setItem("flyamor-launch-seen", "yes"); } catch {}
    setPhase("closed");
  }

  return <>
    {children}
    {phase !== "closed" && <div className={`flyamor-launch-screen ${phase === "celebrate" ? "is-celebrating" : ""}`} role="dialog" aria-modal="true" aria-label="Flyamor website launch celebration">
      <div className="launch-glow"/>
      <div className="launch-content">
        <img className="launch-logo" src="/flyamor-logo.svg" alt="Flyamor Visa Consultancy"/>
        {phase === "countdown" ? <>
          <span className="launch-eyebrow">A NEW JOURNEY BEGINS</span>
          <h1>Something wonderful<br/><em>is taking off.</em></h1>
          <div className="launch-timer" aria-live="off"><strong>{String(Math.floor(seconds / 60)).padStart(2,"0")}:{String(seconds % 60).padStart(2,"0")}</strong><span>WEBSITE LAUNCH COUNTDOWN</span></div>
          <div className="launch-progress"><span style={{width:`${((DURATION-seconds)/DURATION)*100}%`}}/></div>
          <p>Get ready to explore a world of possibilities with Flyamor.</p>
          <button className="launch-skip" onClick={skip}>Skip countdown · Open website</button>
        </> : <>
          <span className="launch-eyebrow">THE MOMENT IS HERE</span>
          <h1>Congratulations!<br/><em>Flyamor is now open.</em></h1>
          <p>Here’s to new destinations and brighter journeys.</p>
          <div className="launch-ribbon" aria-hidden="true"><span/><span/></div>
          <div className="launch-confetti" aria-hidden="true">{Array.from({length:28},(_,i)=><i key={i} style={{"--i":i} as React.CSSProperties}/>)}</div>
          <button className="launch-skip" onClick={skip}>Explore website now <span aria-hidden="true">↗</span></button>
        </>}
      </div>
    </div>}
  </>;
}
