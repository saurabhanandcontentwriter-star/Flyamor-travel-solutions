import type { Metadata } from "next";
import InfoPageShell from "../components/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions | Flyamor Travel Solutions",
  description: "Understand how to make the best use of Flyamor's visa guidance, information and enquiry services.",
};

export default function TermsAndConditionsPage() {
  return <InfoPageShell
    eyebrow="OUR COMMITMENT · YOUR JOURNEY · CLEAR GUIDANCE"
    title={<>Moving forward with <em>clarity and confidence.</em></>}
    intro="At Flyamor, we want your visa-information journey to feel clear, helpful and well organised. These friendly guidelines explain how to use our website and make the most of the information and support available."
    image="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1800&q=82"
    imageAlt="A peaceful path through a green forest"
  >
    <section className="legal-intro-card">
      <span className="legal-eyebrow">THE FLYAMOR WAY</span>
      <h2>Good journeys begin with shared understanding.</h2>
      <p><strong>Last updated: 11 December 2026</strong></p>
      <p>By using the Flyamor website, you agree to these guidelines. They help us keep the experience useful, respectful and transparent for everyone. If anything is unclear, our Contact page is a good place to start.</p>
    </section>
    <div className="legal-content-grid">
      <article className="legal-card"><span>01</span><h3>Guidance to help you prepare</h3><p>Flyamor shares general visa-process information and application-preparation guidance to help you understand possible next steps. We are an independent information and guidance service, not a government department, embassy, consulate or immigration authority. Official authorities make all visa decisions.</p></article>
      <article className="legal-card"><span>02</span><h3>Stay informed with official sources</h3><p>Visa requirements, forms, fees, processing times and eligibility criteria can change. We encourage you to check the latest information with the relevant official authority before making decisions or submitting an application. Our guidance is designed to support your preparation, not replace official instructions or guarantee an outcome.</p></article>
      <article className="legal-card"><span>03</span><h3>Let’s keep information accurate</h3><p>When you contact us, please share information that is accurate and complete to the best of your knowledge. Reviewing official instructions and checking your application details carefully can help you prepare with greater confidence. Please never provide false or misleading information.</p></article>
      <article className="legal-card"><span>04</span><h3>Helpful, respectful communication</h3><p>You are welcome to send an enquiry through our contact form or continue to WhatsApp. A WhatsApp message is sent only when you choose to send it. Sending an enquiry starts a conversation; any separate service or professional arrangement will be explained and agreed independently. We aim to respond as promptly as possible, although response times may vary.</p></article>
      <article className="legal-card"><span>05</span><h3>A website that keeps improving</h3><p>We work to make our website clear, useful and accessible. Pages and information may be refreshed as services and requirements evolve, and occasional maintenance may affect availability. We welcome responsible use of the website and ask visitors not to disrupt its operation or attempt unauthorised access.</p></article>
      <article className="legal-card"><span>06</span><h3>Useful links to trusted sources</h3><p>Our website may link to government authorities and other external resources to help you find relevant information. These websites are managed by their respective organisations and follow their own terms and privacy practices. Please review those details when visiting an external service. Official authorities remain responsible for their decisions and services.</p></article>
      <article className="legal-card"><span>07</span><h3>Respect for creative work</h3><p>We value original ideas and thoughtful design. Unless otherwise stated, Flyamor branding, website text, design and original materials are owned by or used with permission by Flyamor. If you would like to reuse any of our materials, please contact us to discuss permission. Applicable legal exceptions remain unaffected.</p></article>
      <article className="legal-card"><span>08</span><h3>Keeping these guidelines up to date</h3><p>We may update these terms to reflect improvements to the website, our services or relevant requirements. The latest version will be published on this page with its update date. These terms operate subject to applicable laws, and nothing here takes away rights that cannot legally be limited.</p></article>
    </div>
    <section className="legal-bottom-note"><h2>We’re here to help you take the next step.</h2><p>If you have a question about these guidelines or would like to make a general enquiry, get in touch with Flyamor. For final visa requirements and decisions, the relevant official authority is always the best source.</p><a href="/contact">Let’s talk <span>↗</span></a></section>
  </InfoPageShell>;
}
