import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import "./globals.css";
import DeferredWidgets from "./components/DeferredWidgets";

export const metadata: Metadata = {
  title: "Flyamor Travel Solutions | Travel, Holiday Packages & Visa Guidance",
  description:
    "Explore Flyamor Travel Solutions for holiday packages, destination inspiration, travel planning and independent visa-process guidance for international journeys.",
  metadataBase: new URL("https://flyamor-travel-solutions.vercel.app"),
  openGraph: {
    title: "Flyamor Visa Assistance",
    description: "Independent international visa-process guidance, application preparation information and USA B1/B2 and F1 visa support.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}<DeferredWidgets /><a className="flyamor-whatsapp-float" href="https://wa.me/919693445362?text=Hello%20Flyamor%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noreferrer" aria-label="Chat with Flyamor on WhatsApp"><MessageCircle size={22}/><span>WhatsApp us</span></a></body>
    </html>
  );
}