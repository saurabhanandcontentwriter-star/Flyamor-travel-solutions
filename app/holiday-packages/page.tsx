import type { Metadata } from "next";
import { ArrowUpRight, Clock3 } from "lucide-react";
import InfoPageShell from "../components/InfoPageShell";

export const metadata: Metadata = {
  title: "Holiday Packages & Travel Ideas | Flyamor Travel Solutions",
  description: "Explore Flyamor holiday package ideas for Dubai, Bali and Switzerland. Discuss your preferred dates and tailor a journey with our travel team.",
  alternates: { canonical: "/holiday-packages" },
  robots: { index: true, follow: true },
};

const packages = [
  { title: "The Dubai Edit", duration: "4 nights · 5 days", label: "City break", image: "photo-1512453979798-5ea266f8880c", description: "A city escape concept with time to explore Dubai's architecture, culture and attractions." },
  { title: "Bali, Unhurried", duration: "5 nights · 6 days", label: "Island escape", image: "photo-1537996194471-e657df975ab4", description: "A relaxed island journey concept inspired by Bali's landscapes, local culture and coastal stays." },
  { title: "Swiss Alpine Escape", duration: "6 nights · 7 days", label: "Scenic journey", image: "photo-1531366936337-7c912a4589a7", description: "A scenic European trip concept featuring alpine views and time to discover Switzerland." },
];

export default function HolidayPackagesPage() {
  return <InfoPageShell eyebrow="FLYAMOR HOLIDAY PACKAGES" title={<>Find your kind<br/><em>of getaway.</em></>} intro="Explore a few travel ideas to start planning. These are illustrative concepts, not live offers; final availability, inclusions and pricing are confirmed after enquiry." image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1900&q=88" imageAlt="Scenic travel landscape">
    <section className="route-intro"><span className="eyebrow">TRAVEL, THOUGHTFULLY PLANNED</span><h2>Three ideas.<br/><em>Endless ways to explore.</em></h2><p>Tell us your preferred destination, dates and travel style. We can discuss the next steps and whether a package concept can be tailored to your plans.</p></section>
    <div className="route-destination-grid">{packages.map((item, index) => <article className="route-destination-card" key={item.title}><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85`} alt={item.title} loading="lazy"/><div><span className="eyebrow">{String(index + 1).padStart(2, "0")} · {item.label.toUpperCase()}</span><h2>{item.title}</h2><p><Clock3 size={14}/> {item.duration}</p><p>{item.description}</p><a href="/contact">Enquire about this trip <ArrowUpRight size={14}/></a></div></article>)}</div>
    <section className="route-callout"><div><h2>Plan a journey around you</h2><p>Travel dates, availability, inclusions and pricing need to be confirmed individually. No booking is made by viewing these package ideas.</p><a href="/contact">Contact Flyamor <ArrowUpRight size={14}/></a></div></section>
  </InfoPageShell>;
}
