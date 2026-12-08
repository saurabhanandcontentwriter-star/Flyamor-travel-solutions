import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flyamor Travel Solutions | Discover. Dream. Depart.",
  description:
    "Explore destinations, discover holiday experiences and get expert visa assistance with Flyamor Travel Solutions.",
  metadataBase: new URL("https://flyamor-travel-solutions.vercel.app"),
  openGraph: {
    title: "Flyamor Travel Solutions",
    description: "Your journey begins with a dream.",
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