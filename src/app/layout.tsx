import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { siteUrl } from "@/content/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Daffa' Ayyasy — Software Engineer",
    template: "%s — Muhammad Daffa' Ayyasy",
  },
  description:
    "Portfolio of Muhammad Daffa' Ayyasy, a Software Engineer building full-stack web applications with NestJS, Next.js, and PostgreSQL.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Muhammad Daffa' Ayyasy — Software Engineer",
    description: "Experience, projects, and technical skills in full-stack web development, backend engineering, and applied AI/ML.",
    url: siteUrl,
    siteName: "Muhammad Daffa' Ayyasy",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
