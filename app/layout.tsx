import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import type React from "react"
import PwaInstallPrompt from "@/components/pwa-install-prompt"
import PwaRegister from "@/components/pwa-register"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const siteUrl = "https://oeunnuphea.vercel.app"
const siteTitle = "Oeun Nuphea — Software Engineer"
const siteDescription =
  "Software Engineer specializing in scalable REST APIs, real-time WebSockets, database design (MongoDB, MySQL, Redis), and CI/CD pipelines."

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Oeun Nuphea",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/icon-192.png",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  formatDetection: {
    telephone: false,
  },
  title: {
    default: siteTitle,
    template: "%s | Nuphea",
  },
  description: siteDescription,
  keywords: [
    "Oeun Nuphea",
    "Backend Developer",
    "Software Engineer",
    "Full-Stack Developer",
    "Cambodia Developer",
    "Node.js",
    "ExpressJS",
    "NestJS",
    "Python",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "React.js",
    "REST APIs",
    "WebSockets",
    "MongoDB",
    "MySQL",
    "Redis",
    "Docker",
    "CI/CD",
  ],
  authors: [{ name: "Oeun Nuphea", url: siteUrl }],
  creator: "Oeun Nuphea",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Oeun Nuphea",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Oeun Nuphea — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@oeunnuphea",
    images: ["/opengraph-image"],
  },

  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "z5Lf_qvjAaS137922mkFkm79P2ePPPg27j4ElTfGTKI",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased relative min-h-dvh bg-white`}>
        {/* Ambient iOS liquid glass refraction background lights */}
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
          aria-hidden="true"
        >
          <div className="absolute top-0 right-[18%] h-[620px] w-[620px] bg-[radial-gradient(closest-side,rgba(147,197,253,0.28)_0%,rgba(191,219,254,0.16)_45%,transparent_100%)]" />
          <div className="absolute top-[28%] -left-56 h-[700px] w-[700px] bg-[radial-gradient(closest-side,rgba(165,180,252,0.24)_0%,rgba(199,210,254,0.14)_45%,transparent_100%)]" />
          <div className="absolute top-[60%] -right-48 h-[600px] w-[600px] bg-[radial-gradient(closest-side,rgba(186,230,253,0.26)_0%,rgba(224,242,254,0.14)_45%,transparent_100%)]" />
          <div className="absolute bottom-0 left-[28%] h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgba(203,213,225,0.3)_0%,rgba(226,232,240,0.16)_45%,transparent_100%)]" />
          {/* Top edge fade to pure #ffffff so system status bar blends with zero seam */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent" />
        </div>
        {children}
        <PwaRegister />
        <PwaInstallPrompt />
        <Analytics />
      </body>
    </html>
  )
}
