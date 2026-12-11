import type { Metadata } from "next";
import InfoPageShell from "../components/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions | Flyamor Travel Solutions",
  description: "Read the terms for using Flyamor's visa information and enquiry website.",
};

export default function TermsAndConditionsPage() {
  return <InfoPageShell
    eyebrow="TERMS · RESPONSIBLE USE · CLARITY"
    title={<>A clearer understanding of <em>our terms.</em></>}
    intro="These terms explain the basic conditions for using the Flyamor website and its general visa-process information. Please read them before relying on website content or sending an enquiry."
    image="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1800&q=82"
    imageAlt="A clear path through a forest"
  >
    <section className="legal-intro-card">
      <span className="legal-eyebrow">FLYAMOR WEBSITE TERMS</span>
      <h2>Use the information thoughtfully.</h2>
      <p><strong>Last updated: 11 December 2026</strong></p>
      <p>By accessing or using this website, you agree to use it lawfully and in accordance with these terms. If you do not agree, please stop using the website.</p>
    </section>
    <div className="legal-content-grid">
      <article className="legal-card"><span>01</span><h3>Information, not official decisions</h3><p>Flyamor provides general visa-process information and application-preparation guidance. We are not a government department, embassy, consulate or immigration authority. Only the relevant authorities decide visa applications, eligibility, fees and outcomes.</p></article>
      <article className="legal-card"><span>02</span><h3>No guarantee of approval</h3><p>Visa rules, forms, fees, processing times and eligibility criteria can change. No website content or communication guarantees a visa, appointment, approval, entry or a particular processing time. Always verify current requirements with the official authority.</p></article>
      <article className="legal-card"><span>03</span><h3>Your responsibility</h3><p>You are responsible for the accuracy and completeness of information you provide and for reviewing official instructions before applying. Do not submit false, misleading or unlawfully obtained information.</p></article>
      <article className="legal-card"><span>04</span><h3>Enquiries and communication</h3><p>Submitting a contact form or opening WhatsApp does not by itself create an agency, legal or professional advisory relationship. WhatsApp messages are sent only if you choose to send them. Response times are not guaranteed.</p></article>
      <article className="legal-card"><span>05</span><h3>Website content and availability</h3><p>We aim to keep website information useful, but do not warrant that every page is complete, current, uninterrupted or error-free. Content may be updated, moved or removed. You may not misuse the website, attempt unauthorised access or disrupt its operation.</p></article>
      <article className="legal-card"><span>06</span><h3>External links and liability</h3><p>Links to official authorities or third-party services are provided for convenience. Their content and services are controlled by those providers. To the extent permitted by applicable law, Flyamor is not responsible for third-party content, service interruptions or decisions made by immigration authorities.</p></article>
      <article className="legal-card"><span>07</span><h3>Intellectual property</h3><p>Unless otherwise stated, website branding, text, design and original materials are owned by or used with permission by Flyamor. Do not copy, republish or commercially exploit them without prior permission, except where applicable law allows.</p></article>
      <article className="legal-card"><span>08</span><h3>Changes and applicable law</h3><p>These terms may be updated as the website or applicable requirements change. The laws that apply to your use of the website depend on the relevant jurisdiction. Nothing here limits rights or remedies that cannot legally be excluded.</p></article>
    </div>
    <section className="legal-bottom-note"><h2>Need to ask us something?</h2><p>For questions about these terms or a general enquiry, contact Flyamor. For official visa decisions and requirements, consult the relevant government authority.</p><a href="/contact">Contact Flyamor <span>↗</span></a></section>
  </InfoPageShell>;
}
