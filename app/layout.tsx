import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { SiteMotion } from "./components/SiteMotion";
import { IntroGate } from "./components/IntroGate";
import { KiteCursor } from "./components/KiteCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nipun Patel Thumu — Backend & Applied AI Engineering",
  description:
    "Computer Science student building reliable backend systems and applied AI products.",
  keywords: [
    "Nipun Patel Thumu",
    "backend engineering",
    "applied AI",
    "software engineering portfolio",
  ],
  openGraph: {
    title: "Nipun Patel Thumu — Backend & Applied AI Engineering",
    description:
      "Reliable systems, thoughtful APIs, and evidence-grounded AI products.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Nipun Patel Thumu — Backend & Applied AI Engineering",
    description:
      "Reliable systems, thoughtful APIs, and evidence-grounded AI products.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <IntroGate />
        <KiteCursor />
        <SiteMotion />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
