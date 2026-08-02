import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { localeAlternates, siteUrl } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NVIDIA RTX 50 Series — Independent Interactive Concept",
    template: "%s — RTX 50 Concept",
  },
  description:
    "An independent interactive NVIDIA GeForce RTX 50 Series concept with verified specifications, a 3D GPU explorer, technology stories and comparison tools.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  alternates: localeAlternates("/"),
  openGraph: {
    title: "NVIDIA RTX 50 Series — Independent Interactive Concept",
    description:
      "Explore RTX 5060, 5070, 5080 and 5090 through an interactive Blackwell product experience.",
    type: "website",
    url: "/",
    siteName: "RTX 50 Interactive Concept",
    images: [
      {
        url: "/og-card.svg",
        width: 1200,
        height: 630,
        alt: "GeForce RTX 50 Series interactive independent concept",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NVIDIA RTX 50 Series — Independent Interactive Concept",
    description:
      "Interactive 3D GPU explorer, verified specifications and RTX technology stories.",
    images: ["/og-card.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
