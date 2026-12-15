import type { Metadata } from "next";
import InfoPageShell from "../components/InfoPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | Flyamor Travel Solutions",
  description: "Learn how Flyamor handles enquiry information, website preferences and links to third-party services.",
};

export default function PrivacyPolicyPage() {
  return <InfoPageShell
    eyebrow="PRIVACY · TRANSPARENCY · TRUST"
    title={<>Your information deserves <em>care.</em></>}
    intro="This page explains what information you may share with Flyamor, why it is used and the choices available to you when browsing our website or making an enquiry."
    image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=82"
    imageAlt="Connected digital world viewed from space"
  >
    <section className="legal-intro-card">
      <span className="legal-eyebrow">FLYAMOR PRIVACY POLICY</span>
      <h2>Clear information. Respectful handling.</h2>
      <p><strong>Last updated: 11 December 2026</strong></p>
      <p>This policy is a general explanation of the website's information practices. It is not a promise that every communication channel or third-party service follows the same practices. Please read the privacy information of any external service you choose to use.</p>
    </section>
    <div className="legal-content-grid">
      <article className="legal-card"><span>01</span><h3>Information you provide</h3><p>When you submit an enquiry, you may provide your name, phone or WhatsApp number, optional email address, destination, visa category and the message you choose to write. Please do not submit passport scans, identity documents, passwords, payment-card details or other sensitive information through a general enquiry form.</p></article>
      <article className="legal-card"><span>02</span><h3>How information is used</h3><p>Information you provide may be used to understand your enquiry, respond to your questions, communicate about the guidance you requested and maintain the operation of the website. We do not describe this website as an official immigration or government service.</p></article>
      <article className="legal-card"><span>03</span><h3>WhatsApp and external services</h3><p>If you choose to continue through WhatsApp, your browser opens WhatsApp with a prepared message. You decide whether to send it. WhatsApp and other external websites operate under their own terms and privacy policies; Flyamor does not control their data practices.</p></article>
      <article className="legal-card"><span>04</span><h3>Cookies and preferences</h3><p>The website's cookie preference control remembers whether you accepted or rejected optional cookies on this device. The current preference control does not itself activate advertising or analytics cookies. Your browser may also store technical data needed for website functionality.</p></article>
      <article className="legal-card"><span>05</span><h3>Sharing and safeguarding</h3><p>Do not share information you would not want included in an ordinary enquiry. We do not offer your enquiry details for sale. Information may be handled by service providers that support website hosting or communications, subject to the services you use and their applicable terms.</p></article>
      <article className="legal-card"><span>06</span><h3>Your choices</h3><p>You can choose not to submit an enquiry, decline optional cookies, or contact Flyamor to ask about information you previously sent. Requests may need enough detail to identify the enquiry. Applicable privacy rights depend on the laws that apply to you.</p></article>
    </div>
    <section className="legal-bottom-note"><h2>Questions about privacy?</h2><p>Use the Contact page to ask about this policy or an enquiry you have sent. Avoid including sensitive identity or financial documents in your message.</p><a href="/contact">Contact Flyamor <span>↗</span></a></section>
  </InfoPageShell>;
}
