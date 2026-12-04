import type React from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const code = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Engr Abu Kowsar — Technical Project Manager (PMP, PMI-ACP)",
    template: "%s — Engr Abu Kowsar",
  },
  applicationName: "Engr Abu Kowsar",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "technology",
  description:
    "Technical Project Manager delivering national-scale GovTech, cyber-safety, AI and EdTech platforms in Bangladesh. PMP & PMI-ACP certified, 12+ years of experience.",
  keywords: [
    "Project Manager",
    "PMP",
    "PMI-ACP",
    "Agile",
    "Digital Transformation",
    "GovTech",
    "AI Integration",
    "Technical Project Manager",
    "Bangladesh",
    "Abu Kowsar",
    "Engr Abu Kowsar",
    "ICT Division",
    "Project Management Consultant Dhaka",
  ],
  authors: [{ name: "Engr Abu Kowsar", url: "https://www.abukowsar.site" }],
  creator: "Engr Abu Kowsar",
  metadataBase: new URL("https://www.abukowsar.site"),
  openGraph: {
    title: "Engr Abu Kowsar — Technical Project Manager",
    description:
      "PMP & PMI-ACP certified project manager delivering national-scale digital platforms.",
    url: "https://www.abukowsar.site",
    siteName: "Engr Abu Kowsar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engr Abu Kowsar — Technical Project Manager",
    description: "PMP & PMI-ACP certified project manager delivering national-scale digital platforms.",
  },
  formatDetection: { email: false, address: false, telephone: false },
  verification: {
    google: "JOBvVp4ayCWWXNXn1I7gMRIHUgiMaVif6Lr4GIGa0og",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#141a2b" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(serif.variable, body.variable, code.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased transition-colors duration-300">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
