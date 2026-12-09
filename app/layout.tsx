import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flyamor Travel Solutions | Visa Assistance, Flights & Holiday Packages",
  description:
    "Flyamor Travel Solutions offers international visa assistance, USA B1/B2 and F1 visa process guidance, holiday packages, flight and hotel enquiries, and B2B travel support for agents and businesses.",
  metadataBase: new URL("https://flyamor-travel-solutions.vercel.app"),
  openGraph: {
    title: "Flyamor Travel Solutions",
    description: "International travel planning, visa-process guidance, holiday packages, flights, hotels and B2B travel partnerships.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}