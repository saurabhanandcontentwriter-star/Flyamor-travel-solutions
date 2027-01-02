import type { Metadata } from "next";
import "./globals.css";
import "./redesign.css";
import DeferredWidgets from "./components/DeferredWidgets";
import StructuredData from "./components/StructuredData";

const siteUrl = "https://flyamor-travel-solutions.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Flyamor Travel Solutions | Travel Planning & Visa Guidance",
    template: "%s | Flyamor Travel Solutions"
  },
  description:
    "Explore travel planning, holiday ideas, destination information and independent visa-process preparation guidance from Flyamor Travel Solutions.",
  keywords: [
    "Flyamor Travel Solutions",
    "travel planning India",
    "international travel assistance",
    "visa process guidance",
    "visa document preparation",
    "holiday package ideas",
    "international holiday planning",
    "travel destinations"
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  openGraph: {
    title: "Flyamor Travel Solutions | Travel Planning & Visa Guidance",
    description: "Travel planning, holiday ideas, destination information and independent visa-process preparation guidance.",
    type: "website",
    url: siteUrl,
    siteName: "Flyamor Travel Solutions",
    locale: "en_IN",
    images: [{ url: "/flyamor-logo.webp", alt: "Flyamor Travel Solutions" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Flyamor Travel Solutions | Travel Planning & Visa Guidance",
    description: "Travel planning, holiday ideas and visa-process preparation guidance."
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body><StructuredData />{children}<DeferredWidgets /></body>
    </html>
  );
}
