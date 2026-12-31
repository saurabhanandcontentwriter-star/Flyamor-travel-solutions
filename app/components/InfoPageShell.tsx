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
      <a className="wordmark" href="/" aria-label="Flyamor homepage"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions"/></a>
      <nav className="expanded-info-nav" aria-label="Main navigation">
        <a href="/services">Services</a><a href="/destinations">Destinations</a><a href="/travel-hub">Travel Hub</a><a href="/about">About us</a><a href="/contact">Contact</a>
      </nav>
      <a className="site-home-button" href="/contact" aria-label="Plan your trip">Plan your trip <ArrowUpRight size={15}/></a>
    </header>
    <section className="expanded-info-hero">
      <img src={image} alt={imageAlt} />
      <div className="expanded-info-hero-overlay"/>
      <div className="expanded-info-hero-copy"><span className="eyebrow eyebrow-light">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div>
    </section>
    <div className="expanded-info-body">{children}</div>
    <footer className="expanded-info-footer">
      <div><a className="wordmark wordmark-light" href="/"><img src="/flyamor-logo.webp" alt="Flyamor Travel Solutions"/></a><p>Independent visa-process information and application-preparation guidance.</p></div>
      <div className="expanded-info-footer-links"><a href="/services">Services</a><a href="/destinations">Destinations</a><a href="/travel-hub">Travel Hub</a><a href="/about">About us</a><a href="/contact">Contact</a></div>
      <small>Flyamor is not a government agency or law firm. Visa decisions are made only by the relevant authorities. No approval is guaranteed.</small>
    </footer>
  </main>;
}
