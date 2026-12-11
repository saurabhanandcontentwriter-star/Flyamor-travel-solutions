import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type InfoPageShellProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
};

export default function InfoPageShell({ eyebrow, title, intro, image, imageAlt, children }: InfoPageShellProps) {
  return <main className="info-page expanded-info-page">
    <header className="info-header">
      <a className="flyamor-brand-logo" href="/" aria-label="Flyamor homepage"><img src="/flyamor-logo.svg" alt="Flyamor Visa Consultancy" /></a>
      <nav className="expanded-info-nav" aria-label="Main navigation">
        <a href="/services">Visa services</a><a href="/destinations">Destinations</a><a href="/process">Our process</a><a href="/about">About us</a><a href="/faq">FAQs</a>
      </nav>
      <a className="text-link" href="/"><ArrowLeft size={15}/> Home</a>
    </header>
    <section className="expanded-info-hero">
      <img src={image} alt={imageAlt} />
      <div className="expanded-info-hero-overlay"/>
      <div className="expanded-info-hero-copy"><span className="eyebrow eyebrow-light">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div>
    </section>
    <div className="expanded-info-body">{children}</div>
    <footer className="expanded-info-footer">
      <div><a className="flyamor-brand-logo flyamor-brand-logo-light" href="/" aria-label="Flyamor homepage"><img src="/flyamor-logo.svg" alt="Flyamor Visa Consultancy" /></a><p>Independent visa-process information and application-preparation guidance.</p></div>
      <div className="expanded-info-footer-links"><a href="/services">Visa services</a><a href="/destinations">Destinations</a><a href="/process">Our process</a><a href="/about">About us</a><a href="/faq">FAQs</a><a href="/contact">Contact</a><a href="/privacy-policy">Privacy</a><a href="/terms-and-conditions">Terms</a></div>
      <small>Flyamor is not a government agency or law firm. Visa decisions are made only by the relevant authorities. No approval is guaranteed.</small>
    </footer>
  </main>;
}
