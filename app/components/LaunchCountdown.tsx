"use client";

import { useEffect, useRef, useState } from "react";

const DJ_BASS = [55, 55, 65.41, 73.42, 55, 55, 82.41, 73.42];

const DURATION = 60;

export default function LaunchCountdown({ children }: { children: React.ReactNode }) {
  const [seconds, setSeconds] = useState(DURATION);
  const [phase, setPhase] = useState<"countdown" | "celebrate" | "closed">("countdown");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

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
      const master = context.createGain(); master.gain.value = 0.22; master.connect(context.destination);
      const kick = () => {
        const osc = context.createOscillator(); const env = context.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(145, context.currentTime); osc.frequency.exponentialRampToValueAtTime(42, context.currentTime + 0.16);
        env.gain.setValueAtTime(0.75, context.currentTime); env.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.19);
        osc.connect(env); env.connect(master); osc.start(); osc.stop(context.currentTime + 0.2);
      };
      const bass = (frequency: number) => {
        const osc = context.createOscillator(); const env = context.createGain();
        osc.type = "triangle"; osc.frequency.value = frequency;
        env.gain.setValueAtTime(0.0001, context.currentTime); env.gain.exponentialRampToValueAtTime(0.32, context.currentTime + 0.025); env.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22);
        osc.connect(env); env.connect(master); osc.start(); osc.stop(context.currentTime + 0.24);
      };
      const hat = () => {
        const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.045), context.sampleRate);
        const data = buffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = context.createBufferSource(); const filter = context.createBiquadFilter(); const env = context.createGain();
        noise.buffer = buffer; filter.type = "highpass"; filter.frequency.value = 8500;
        env.gain.setValueAtTime(0.11, context.currentTime); env.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.045);
        noise.connect(filter); filter.connect(env); env.connect(master); noise.start();
      };
      const clap = () => {
        const buffer = context.createBuffer(1, Math.floor(context.sampleRate * 0.12), context.sampleRate);
        const data = buffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        const noise = context.createBufferSource(); const filter = context.createBiquadFilter(); const env = context.createGain();
        noise.buffer = buffer; filter.type = "bandpass"; filter.frequency.value = 1800;
        env.gain.setValueAtTime(0.25, context.currentTime); env.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);
        noise.connect(filter); filter.connect(env); env.connect(master); noise.start();
      };
      const lead = (frequency: number) => {
        const osc = context.createOscillator(); const env = context.createGain();
        osc.type = "sawtooth"; osc.frequency.value = frequency * 2;
        env.gain.setValueAtTime(0.0001, context.currentTime); env.gain.exponentialRampToValueAtTime(0.07, context.currentTime + 0.02); env.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18);
        osc.connect(env); env.connect(master); osc.start(); osc.stop(context.currentTime + 0.2);
      };
      let step = 0;
      musicTimerRef.current = window.setInterval(() => {
        if (context.state !== "running") return;
        if (step % 8 === 0 || step % 8 === 4) kick();
        if (step % 2 === 0) hat();
        if (step % 8 === 4) clap();
        if (step % 4 === 0) bass(DJ_BASS[(step / 4) % DJ_BASS.length]);
        if (phaseRef.current === "celebrate" && step % 2 === 0) lead([440, 523.25, 659.25, 783.99][(step / 2) % 4]);
        step++;
      }, 125);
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
