"use client";

import { useEffect, useRef, useState } from "react";

const LAUNCH_NOTES = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];

const DURATION = 60;

export default function LaunchCountdown({ children }: { children: React.ReactNode }) {
  const [seconds, setSeconds] = useState(DURATION);
  const [phase, setPhase] = useState<"countdown" | "celebrate" | "closed">("countdown");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);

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
    }, 1000);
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

  async function toggleMusic() {
    if (musicOn) {
      if (musicTimerRef.current !== null) window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
      if (audioRef.current) await audioRef.current.close();
      audioRef.current = null;
      setMusicOn(false);
      return;
    }
    try {
      const context = new AudioContext();
      await context.resume();
      audioRef.current = context;
      const master = context.createGain(); master.gain.value = 0.055; master.connect(context.destination);
      const playNote = (frequency: number) => {
        if (context.state !== "running") return;
        const oscillator = context.createOscillator(); const envelope = context.createGain();
        oscillator.type = "sine"; oscillator.frequency.value = frequency;
        envelope.gain.setValueAtTime(0.0001, context.currentTime);
        envelope.gain.exponentialRampToValueAtTime(0.24, context.currentTime + 0.12);
        envelope.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.15);
        oscillator.connect(envelope); envelope.connect(master); oscillator.start(); oscillator.stop(context.currentTime + 1.2);
      };
      playNote(LAUNCH_NOTES[0]);
      musicTimerRef.current = window.setInterval(() => { playNote(LAUNCH_NOTES[noteIndexRef.current % LAUNCH_NOTES.length]); noteIndexRef.current += 1; }, 650);
      setMusicOn(true);
    } catch { setMusicOn(false); }
  }

  useEffect(() => () => {
    if (musicTimerRef.current !== null) window.clearInterval(musicTimerRef.current);
    if (audioRef.current) void audioRef.current.close();
  }, []);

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
          <div className="launch-actions"><button className="launch-skip" onClick={skip}>Skip countdown · Open website</button><button className="launch-music" onClick={toggleMusic} aria-pressed={musicOn}>{musicOn ? "♫ Music on · Turn off" : "♫ Play launch music"}</button></div>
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
