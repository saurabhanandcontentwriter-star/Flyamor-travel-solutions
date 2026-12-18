import "./travel-hub.css";
import type { Metadata } from "next";
import TravelHubChecklist from "../components/TravelHubChecklist";

export const metadata: Metadata = {
  title: "Visa Preparation Hub & UK Visitor Visa Checklist | Flyamor",
  description: "Explore Flyamor visa preparation resources, destination-specific official visa links, document guidance and a UK visitor visa checklist with progress tracking and PDF download.",
  alternates: { canonical: "/travel-hub" },
  openGraph: {
    title: "Visa Preparation Resources & Travel Checklist | Flyamor",
    description: "Visa preparation guidance, document organisation and a UK visitor checklist from Flyamor Travel Solutions. Confirm all rules with official immigration authorities.",
    type: "website",
    url: "/travel-hub",
  },
  robots: { index: true, follow: true },
};

export default function TravelHubPage() {
  return <TravelHubChecklist />;
}
