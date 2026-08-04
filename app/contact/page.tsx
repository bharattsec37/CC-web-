"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, MessageSquare, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (key: string, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name required";
    if (!formData.email.includes("@")) errs.email = "Valid email required";
    if (!formData.message.trim()) errs.message = "Message required";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        toast.success("Message sent! We'll get back to you soon 📧");
      } else {
        toast.error(data.error || "Failed to send message");
      }
    } catch (err) {
      toast.error("An error occurred");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-16 max-w-5xl mx-auto">
        <SectionHeader
          badge="Contact Us"
          title="Let's"
          titleHighlight="Connect"
          description="Have a question, suggestion, or want to collaborate? We'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-10 flex flex-col items-center text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, #8b5cf6, #3b82f6)" }}
                >
                  <CheckCircle size={28} className="text-white" />
                </motion.div>
                <h3 className="text-white font-bold text-xl mb-2" style={{ fontFamily: "Space Grotesk" }}>Message Sent!</h3>
                <p className="text-text-secondary text-sm mb-6">We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setFormData({ name: "", email: "", subject: "", message: "" }); }} className="btn-ghost text-sm">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-4">
                <h2 className="text-white font-semibold mb-2" style={{ fontFamily: "Space Grotesk" }}>Send a Message</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">Name</label>
                    <input type="text" value={formData.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" className="form-input" />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">Email</label>
                    <input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} placeholder="your@email.com" className="form-input" />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>
                
                <div>
                  <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">Subject</label>
                  <input type="text" value={formData.subject} onChange={(e) => update("subject", e.target.value)} placeholder="What's this about?" className="form-input" />
                </div>
                
                <div>
                  <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">Message</label>
                  <textarea value={formData.message} onChange={(e) => update("message", e.target.value)} placeholder="Your message..." rows={5} className="form-input resize-none" />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                  data-cursor-hover
                >
                  {sending ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            {[
              { icon: MapPin, title: "Visit Us", lines: ["TSEC Campus, S.V. Road", "Bandra (W), Mumbai — 400050", "Room: Cultural Committee Office, 2nd Floor"], color: "#8b5cf6" },
              { icon: Mail, title: "Email Us", lines: ["culturalcommittee@tsec.edu.in", "admin@tsec-cultural.in"], color: "#3b82f6" },
              { icon: Phone, title: "Call Us", lines: ["+91 98765 43210 (Mon–Sat, 10–5)", "+91 98765 43211 (Events Only)"], color: "#06b6d4" },
              { icon: MessageSquare, title: "Social Media", lines: ["Instagram: @tsec_cultural", "Twitter: @tsec_cultural", "LinkedIn: TSEC Cultural Committee"], color: "#ec4899" },
            ].map((info, i) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                whileHover={{ x: 4 }}
                className="glass-card rounded-2xl p-5 flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${info.color}15` }}>
                  <info.icon size={18} style={{ color: info.color }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm mb-1.5" style={{ fontFamily: "Space Grotesk" }}>{info.title}</p>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-text-secondary text-xs leading-relaxed">{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
