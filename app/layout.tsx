import type { Metadata } from "next";
import "./globals.css";
import "./redesign.css";
import "./premium.css";
import DeferredWidgets from "./components/DeferredWidgets";

export const metadata: Metadata = {
  title: "Flyamor Travel Solutions | Premium Travel Planning & Visa Guidance",
  description:
    "Plan meaningful journeys with Flyamor Travel Solutions. Explore destination inspiration, thoughtful travel planning, holiday enquiries and independent visa preparation guidance.",
  metadataBase: new URL("https://flyamor-travel-solutions.vercel.app"),
  openGraph: {
    title: "Flyamor Travel Solutions",
    description:
      "Thoughtful travel planning, destination inspiration and independent visa preparation guidance for your next journey.",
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
      <body>{children}<DeferredWidgets /></body>
    </html>
  );
}
