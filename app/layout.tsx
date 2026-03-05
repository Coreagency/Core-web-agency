import "./globals.css";

import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Core Web Agency",
    template: "%s | Core Web Agency"
  },
  description: "Core Web Agency designs and builds modern multilingual web products with measurable growth outcomes.",
  openGraph: {
    title: "Core Web Agency",
    description: "Digital product strategy, design, and web engineering for growth-focused teams.",
    type: "website",
    url: siteUrl,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Core Web Agency" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Core Web Agency",
    description: "Modern web products with measurable outcomes."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
