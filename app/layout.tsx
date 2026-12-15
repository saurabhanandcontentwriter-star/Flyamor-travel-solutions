import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import WhatsAppChatWidget from "./components/WhatsAppChatWidget";
import CookieConsentAndTour from "./components/CookieConsentAndTour";

export const metadata: Metadata = {
  title: "Flyamor Visa Assistance | International Visa Guidance & USA B1/B2, F1",
  description:
    "Flyamor provides independent visa-process information and application-preparation guidance for USA B1/B2 and F1, UK, Schengen, Canada, Australia, UAE and other destinations. No visa approval is guaranteed.",
  metadataBase: new URL("https://flyamor-travel-solutions.vercel.app"),
  icons: { icon: "/flyamor-icon.svg", shortcut: "/flyamor-icon.svg", apple: "/flyamor-icon.svg" },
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
      <body>{children}<WhatsAppChatWidget /><CookieConsentAndTour /></body>
    </html>
  );
}