"use client";

import { useMemo, useState } from "react";
import { ArrowDownToLine, CheckCircle2, ChevronRight, FileCheck2, ShieldCheck, RotateCcw, ClipboardCheck } from "lucide-react";

const taskGroups = [
  { title: "01 · Before you begin", intro: "Confirm the route and basic travel requirements.", tasks: ["Check whether you need a UK visa or an electronic travel authorisation (ETA)", "Choose the visitor route that matches your actual purpose of travel", "Review passport validity and identity details"] },
  { title: "02 · Plan your visit", intro: "Organise the information that explains your trip.", tasks: ["Write down your intended travel dates and length of stay", "Prepare a clear outline of your tourism or visit plans", "Review where you may stay and how the trip will be funded"] },
  { title: "03 · Prepare your application", intro: "Use current official instructions for forms and appointments.", tasks: ["Read the current application form guidance and fee information", "Check whether an appointment or biometrics are required"] },
  { title: "04 · Final review", intro: "Check accuracy before submitting anything.", tasks: ["Check that all details are accurate and consistent", "Verify the latest requirements on the official GOV.UK website"] },
];
const tasks = taskGroups.flatMap((group) => group.tasks);

function pdfEscape(value: string) {
  return value.normalize("NFKD").replace(/[^\x20-\x7E]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function makeChecklistPdf(checked: boolean[]) {
  const lines: string[] = [];
  const addText = (x: number, y: number, size: number, text: string, font = "F1", color = "0.12 0.22 0.26") => {
    lines.push(`BT / ${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm (${pdfEscape(text)}) Tj ET`);
  };
  lines.push("0.06 0.17 0.22 rg 0 0 595 842 re f");
  lines.push("0.97 0.96 0.93 rg 34 34 527 774 re f");
  addText(62, 760, 10, "FLYAMOR  /  TRAVEL SOLUTIONS", "F2", "0.22 0.46 0.44");
  addText(62, 714, 27, "UK Visitor Travel Checklist", "F2", "0.06 0.17 0.22");
  addText(62, 690, 10, "TOURISM / VISIT  •  PERSONAL PREPARATION GUIDE", "F2", "0.55 0.45 0.27");
  lines.push("0.85 0.72 0.48 RG 62 674 m 533 674 l S");
  addText(62, 642, 11, "Before you apply", "F2");
  addText(62, 622, 9, "Use this checklist to organise your preparation. Requirements depend on your", "F1", "0.35 0.40 0.41");
  addText(62, 607, 9, "nationality, circumstances and travel purpose. Check the latest official guidance.", "F1", "0.35 0.40 0.41");
  let y = 566;
  tasks.forEach((task, i) => {
    lines.push("0.88 0.88 0.84 RG 62 " + (y - 16) + " 14 14 re S");
    if (checked[i]) {
      lines.push("0.22 0.50 0.46 RG 64 " + (y - 10) + " m 68 " + (y - 14) + " l 75 " + (y - 4) + " l S");
    }
    addText(88, y - 5, 9, task, "F1", "0.15 0.22 0.24");
    lines.push("0.89 0.88 0.84 RG 62 " + (y - 29) + " m 533 " + (y - 29) + " l S");
    y -= 38;
  });
  addText(62, 145, 11, "Important reminders", "F2");
  addText(62, 124, 9, "• Use the official UK government website for current visa routes, fees and forms.", "F1", "0.35 0.40 0.41");
  addText(62, 108, 9, "• Do not rely on this general checklist as a decision on your eligibility.", "F1", "0.35 0.40 0.41");
  addText(62, 92, 9, "• Never submit false information or documents.", "F1", "0.35 0.40 0.41");
  lines.push("0.85 0.72 0.48 RG 62 75 m 533 75 l S");
  addText(62, 57, 8, "FLYAMOR IS AN INDEPENDENT ASSISTANCE SERVICE — NOT A GOVERNMENT AUTHORITY.", "F2", "0.40 0.44 0.43");
  addText(62, 44, 8, "Always verify requirements at gov.uk/check-uk-visa. No visa outcome is guaranteed.", "F1", "0.40 0.44 0.43");

  const stream = lines.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R /PageMode /UseNone >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}\nendstream`,
    "<< /Title (Flyamor UK Visitor Travel Checklist) /Author (Flyamor Travel Solutions) /Subject (UK tourism and visitor visa preparation checklist) /Keywords (Flyamor, UK visitor visa, travel checklist, tourism, visa preparation) /Creator (Flyamor Travel Hub) >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, i) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => { pdf += String(offset).padStart(10, "0") + " 00000 n \n"; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 7 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export default function TravelHubChecklist() {
  const [checked, setChecked] = useState<boolean[]>(tasks.map(() => false));
  const completed = useMemo(() => checked.filter(Boolean).length, [checked]);
  const progress = Math.round((completed / tasks.length) * 100);

  function downloadPdf() {
    const url = URL.createObjectURL(makeChecklistPdf(checked));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Flyamor-UK-Visitor-Travel-Checklist.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="travel-hub-page">
      <header className="travel-hub-header">
        <a href="/" className="travel-hub-brand">FLYAMOR<span>TRAVEL SOLUTIONS</span></a>
        <a href="/services" className="travel-hub-back"><ChevronRight size={15}/> Visa guidance</a>
      </header>
      <section className="travel-hub-hero">
        <div className="travel-hub-kicker"><span/> YOUR JOURNEY, ORGANISED</div>
        <h1>Travel preparation,<br/><em>made clearer.</em></h1>
        <p>A practical checklist to help you organise your UK tourism or visitor visa preparation. Track your progress and keep a copy for your records.</p>
      </section>
      <section className="travel-hub-content" aria-labelledby="checklist-title">
        <div className="travel-hub-card">
          <div className="travel-hub-intro-strip"><ClipboardCheck size={19}/><span>Work through each stage at your own pace. Tick items as you complete them.</span></div>
          <div className="travel-hub-card-head">
            <div>
              <span className="travel-hub-eyebrow">DESTINATION CHECKLIST</span>
              <h2 id="checklist-title">United Kingdom · Tourism / Visit</h2>
              <p>{completed} of {tasks.length} tasks completed · {progress}% complete</p>
            </div>
            <div className="travel-hub-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: progress + "%" }}/></div>
          </div>
          <div className="travel-hub-sections">
            {taskGroups.map((group) => (
              <section className="travel-hub-task-section" key={group.title}>
                <div className="travel-hub-section-heading"><div><h3>{group.title}</h3><p>{group.intro}</p></div><span>{group.tasks.filter((task) => checked[tasks.indexOf(task)]).length}/{group.tasks.length}</span></div>
                <div className="travel-hub-task-grid">
                  {group.tasks.map((task) => {
                    const index = tasks.indexOf(task);
                    return <label className={checked[index] ? "travel-hub-task is-checked" : "travel-hub-task"} key={task}>
                      <input type="checkbox" checked={checked[index]} onChange={(event) => setChecked((old) => old.map((value, i) => i === index ? event.target.checked : value))}/>
                      <span className="travel-hub-checkbox"><CheckCircle2 size={17}/></span><span>{task}</span>
                    </label>;
                  })}
                </div>
              </section>
            ))}
          </div>
          <div className="travel-hub-download-row">
            <button type="button" className="travel-hub-download" onClick={downloadPdf}><ArrowDownToLine size={17}/> Download progress PDF</button>
            <button type="button" className="travel-hub-reset" onClick={() => setChecked(tasks.map(() => false))}><RotateCcw size={15}/> Reset checklist</button>
            <span><FileCheck2 size={15}/> Your checked items are included</span>
          </div>
          <p className="travel-hub-disclaimer"><ShieldCheck size={16}/> This is a general preparation checklist, not an official or exhaustive document list. Always confirm current requirements with the relevant authority.</p>
        </div>
        <aside className="travel-hub-help">
          <div><span className="travel-hub-eyebrow">OFFICIAL UK GUIDANCE</span><h3>Check the latest requirements.</h3><p>Visa routes, fees and supporting evidence can change. Use the official UK government service before you apply.</p><a href="https://www.gov.uk/check-uk-visa" target="_blank" rel="noreferrer">Visit GOV.UK <ChevronRight size={15}/></a></div>
        </aside>
      </section>
      <footer className="travel-hub-footer"><a href="/">FLYAMOR</a><span>Independent travel and visa-process guidance · No visa outcome is guaranteed.</span><a href="/privacy-policy">Privacy</a></footer>
    </main>
  );
}
