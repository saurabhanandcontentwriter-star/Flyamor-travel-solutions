import "./travel-hub.css";
import type { Metadata } from "next";
import TravelHubChecklist from "../components/TravelHubChecklist";

export const metadata: Metadata = {
  title: "UK Visitor Visa Checklist & Travel Preparation Guide | Flyamor",
  description: "Use Flyamor's UK visitor visa and tourism preparation checklist to organise your travel information, track progress and download a printable PDF. Always verify current requirements with GOV.UK.",
  alternates: { canonical: "/travel-hub" },
  openGraph: {
    title: "UK Visitor Travel Checklist | Flyamor",
    description: "A practical UK tourism and visitor visa preparation checklist from Flyamor Travel Solutions.",
    type: "website",
    url: "/travel-hub",
  },
  robots: { index: true, follow: true },
};

export default function TravelHubPage() {
  return <TravelHubChecklist />;
}
