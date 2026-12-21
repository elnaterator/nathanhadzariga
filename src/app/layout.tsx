import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { themeScript } from "../lib/theme";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

export const metadata: Metadata = {
  title: {
    default: "Nathan Hadzariga | Staff Software Engineer",
    template: "%s | Nathan Hadzariga",
  },
  description:
    "Staff Software Engineer at Experian. Portfolio showcasing scalable systems, technical leadership, and impactful projects.",
  keywords: [
    "Software Engineer",
    "Staff Engineer",
    "Full Stack",
    "TypeScript",
    "React",
    "Next.js",
    "Technical Leadership",
  ],
  authors: [{ name: "Nathan Hadzariga" }],
  creator: "Nathan Hadzariga",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nathanhadzariga.com",
    title: "Nathan Hadzariga | Staff Software Engineer",
    description:
      "Staff Software Engineer portfolio showcasing scalable systems, technical leadership, and impactful projects.",
    siteName: "Nathan Hadzariga",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Hadzariga | Staff Software Engineer",
    description:
      "Staff Software Engineer portfolio showcasing scalable systems and technical leadership.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme is set by themeScript before hydration, so React must not
    // flag the attribute mismatch.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${grotesk.variable} font-sans bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
