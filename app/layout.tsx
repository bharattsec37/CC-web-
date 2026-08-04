import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageLoader from "@/components/layout/PageLoader";
import CustomCursor from "@/components/effects/CustomCursor";
import GradientOrbs from "@/components/effects/GradientOrbs";
import ScrollProgress from "@/components/effects/ScrollProgress";
import AIAssistant from "@/components/ai/AIAssistant";
import { Toaster } from "react-hot-toast";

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
        {/* Noise texture */}
        <div className="noise-overlay" aria-hidden />

        {/* Floral Pattern Overlay */}
        <div 
          className="fixed inset-0 z-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: "url('/images/bg-pattern-full.jpg')",
            backgroundRepeat: "repeat",
            backgroundSize: "350px",
            mixBlendMode: "lighten"
          }}
          aria-hidden
        />

        {/* Page Loader */}
        <PageLoader />

        {/* Custom Cursor (desktop only) */}
        <CustomCursor />

        {/* Scroll Progress */}
        <ScrollProgress />

        {/* Background Orbs */}
        <GradientOrbs />

        {/* Navigation */}
        <Navbar />

        {/* Page Content */}
        <main className="relative z-10">{children}</main>

        {/* Footer */}
        <Footer />

        {/* AI Assistant */}
        <AIAssistant />

        {/* Toast Notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111111",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
