import type { Metadata } from "next";
import "./globals.css";
import dynamic from "next/dynamic";

const FlyamorChatWidget = dynamic(() => import("./components/FlyamorChatWidget"), { ssr: false, loading: () => null });
const FlyamorEnquiryPopup = dynamic(() => import("./components/FlyamorEnquiryPopup"), { ssr: false, loading: () => null });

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
      <body>{children}<FlyamorChatWidget /><FlyamorEnquiryPopup /></body>
    </html>
  );
}