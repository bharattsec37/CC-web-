import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/effects/CustomCursor";
import GradientOrbs from "@/components/effects/GradientOrbs";
import ScrollProgress from "@/components/effects/ScrollProgress";
import MotionSettings from "@/components/effects/MotionSettings";

// Same value as in next.config.ts (empty by default)
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "TSEC Cultural Committee",
  description:
    "TSEC Cultural Committee — organizing premier cultural events at Thakur Shyamnarayan Engineering College (TSEC), Mumbai. Freshers, 15 Aug, 26 Jan, and Goonj.",
  keywords: [
    "TSEC", "Cultural Committee", "Thakur Shyamnarayan", "College Events", "Mumbai",
    "Nebula Fest", "Freshers", "Engineering College", "Cultural Events",
  ],
  authors: [{ name: "Bharat Patel" }],
  openGraph: {
    title: "TSEC Cultural Committee",
    description: "Where Innovation Meets Celebration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ background: "#050505" }}>
        <MotionSettings>
        {/* Noise texture */}
        <div className="noise-overlay" aria-hidden />

        {/* Floral pattern (hidden on phones, see globals.css) */}
        <div
          className="fixed inset-0 z-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `url('${BASE_PATH}/images/bg-pattern-full.jpg')`,
            backgroundRepeat: "repeat",
            backgroundSize: "350px",
            mixBlendMode: "lighten",
          }}
          aria-hidden
        />

        {/* Custom Cursor (desktop only) */}
        <CustomCursor />

        {/* Scroll Progress */}
        <ScrollProgress />

        {/* Background Orbs */}
        <GradientOrbs />

        {/* Navigation */}
        <Navbar />

        {/* Page Content */}
        <main className="relative z-10 w-full">{children}</main>
        </MotionSettings>
      </body>
    </html>
  );
}
