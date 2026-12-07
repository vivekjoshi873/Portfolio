import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { GridFrame } from "@/components/layout/GridFrame";
import { JsonLd } from "@/components/layout/JsonLd";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ThemeSync } from "@/components/ui/ThemeSync";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { themeBootScript } from "@/lib/theme-script";
import "./globals.css";

const serif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: profile.about[0],
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: profile.about[0],
    url: site.url,
    siteName: profile.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: profile.about[0],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="bg-bg font-sans text-fg antialiased">
        <ThemeSync />
        <GridFrame>{children}</GridFrame>
        <CommandPalette />
        <JsonLd />
      </body>
    </html>
  );
}
