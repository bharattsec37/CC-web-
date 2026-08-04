"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Download, Award, CheckCircle, Shield, X, AlertCircle } from "lucide-react";
import { CERTIFICATES } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import SectionHeader from "@/components/shared/SectionHeader";

function CertificateCard({ cert }: { cert: (typeof CERTIFICATES)[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="cert-card rounded-2xl overflow-hidden max-w-2xl mx-auto w-full"
    >
      {/* Certificate Header */}
      <div className="relative p-8 md:p-10 text-center" style={{ background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)" }}>
        {/* Corner ornaments */}
        <div className="absolute top-4 left-4 w-8 h-8 rounded-full border border-accent-purple/30 opacity-50" />
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-accent-purple/30 opacity-50" />
        <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full border border-accent-cyan/30 opacity-50" />
        <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full border border-accent-cyan/30 opacity-50" />

        {/* Top border gradient */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-purple to-transparent" />

        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(139,92,246,0.2)" }}>
            <Award size={16} className="text-accent-purple" />
          </div>
          <span className="text-text-secondary text-sm uppercase tracking-widest">Certificate of</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          {cert.position.includes("Place") ? "Achievement" : "Participation"}
        </h2>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-accent-purple to-transparent mx-auto my-4" />

        <p className="text-text-secondary text-sm mb-2">This is to certify that</p>
        <h3 className="text-2xl font-bold gradient-text mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          {cert.studentName}
        </h3>
        <p className="text-text-secondary text-sm mb-4">
          {cert.branch} · {cert.year}
        </p>

        <p className="text-text-secondary text-sm mb-1">
          has successfully participated in
        </p>
        <p className="text-white font-semibold text-lg mb-1">{cert.event}</p>
        {cert.position !== "Participant" && (
          <p className="text-accent-purple font-bold text-xl">🏆 {cert.position}</p>
        )}

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent mx-auto my-4" />

        <p className="text-text-muted text-xs">
          Issued on {formatDate(cert.date)} by {cert.issuedBy}
        </p>

        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
      </div>

      {/* Certificate Footer */}
      <div className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-green-400 text-sm">
            <CheckCircle size={14} />
            <span>Verified</span>
          </div>
          <span className="text-text-muted text-xs font-mono">{cert.id}</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => window.print()}
          className="btn-primary flex items-center gap-2 text-sm"
          data-cursor-hover
        >
          <Download size={14} />
          Download PDF
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function CertificatesPage() {
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState<(typeof CERTIFICATES)[0] | null | "not-found">(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!searchId.trim()) return;
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      const found = CERTIFICATES.find(
        (c) => c.id.toLowerCase() === searchId.toLowerCase()
      );
      setResult(found || "not-found");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-16 max-w-4xl mx-auto">
        <SectionHeader
          badge="Certificates"
          title="Verify Your"
          titleHighlight="Certificate"
          description="Enter your Certificate ID to view, verify, and download your certificate."
        />

        {/* Search */}
        <div className="max-w-lg mx-auto mb-12">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="e.g. CERT-001-2024"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="form-input pl-10"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSearch}
              disabled={loading}
              className="btn-primary flex items-center gap-2"
              data-cursor-hover
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Shield size={14} />
                  Verify
                </>
              )}
            </motion.button>
          </div>

          <p className="text-text-muted text-xs mt-3 text-center">
            Try: CERT-001-2024, CERT-002-2024, or CERT-003-2024
          </p>
        </div>

        {/* Result */}
        <AnimatePresence mode="wait">
          {result === "not-found" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <AlertCircle size={40} className="text-red-400 mx-auto mb-4" />
              <p className="text-white font-semibold text-lg mb-2">Certificate Not Found</p>
              <p className="text-text-secondary text-sm">
                No certificate found with ID "{searchId}". Please check the ID and try again.
              </p>
            </motion.div>
          )}

          {result && result !== "not-found" && (
            <CertificateCard cert={result} />
          )}
        </AnimatePresence>

        {/* Stats */}
        {!result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8"
          >
            {[
              { label: "Certificates Issued", value: "2,340+" },
              { label: "Events Covered", value: "28" },
              { label: "Students Recognized", value: "1,800+" },
            ].map((stat, i) => (
              <div key={i} className="glass-card rounded-2xl p-5 text-center">
                <p className="text-2xl font-bold gradient-text mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  {stat.value}
                </p>
                <p className="text-text-secondary text-xs">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
