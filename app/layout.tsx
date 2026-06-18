import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dr-abdallahhosny.vercel.app"),
  title: "Abdallah Hosny — Project Controls & Planning Leader",
  description:
    "Abdallah Hosny is a Project Controls & Planning Leader with 13+ years of experience in planning, scheduling, cost control and infrastructure delivery across Egypt and Saudi Arabia.",
  keywords: [
    "Abdallah Hosny",
    "Project Controls",
    "Planning",
    "Scheduling",
    "Primavera P6",
    "Cost Control",
    "EVM",
    "Delay Analysis",
    "FIDIC",
    "Construction Project Management",
    "Saudi Arabia",
    "Egypt",
  ],
  authors: [{ name: "Abdallah Hosny" }],
  creator: "Abdallah Hosny",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dr-abdallahhosny.vercel.app",
    title: "Abdallah Hosny — Project Controls & Planning Leader",
    description:
      "Project Controls & Planning Leader. 13+ years in infrastructure mega-projects across Egypt & Saudi Arabia.",
    siteName: "Abdallah Hosny",
    // OG image is auto-discovered from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdallah Hosny — Project Controls & Planning Leader",
    description:
      "Project Controls & Planning Leader. 13+ years in infrastructure mega-projects across Egypt & Saudi Arabia.",
    // Twitter image is auto-discovered from app/opengraph-image.tsx
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  alternates: {
    canonical: "https://dr-abdallahhosny.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
