"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Mail, Phone, BookOpen, Calendar, ArrowRight, ArrowLeft, CheckCircle, Download,
} from "lucide-react";
import { EVENTS } from "@/lib/data";
import { generateUniqueId } from "@/lib/utils";
import toast from "react-hot-toast";

// QR Code using a simple SVG-based placeholder
function QRCodePlaceholder({ data }: { data: string }) {
  return (
    <div className="w-32 h-32 bg-white p-2 rounded-xl flex items-center justify-center">
      {/* Simple QR-like pattern */}
      <div className="w-full h-full grid grid-cols-7 gap-0.5">
        {Array.from({ length: 49 }).map((_, i) => {
          const isCorner =
            (i < 16 && i % 7 < 3 && Math.floor(i / 7) < 3) ||
            (i >= 0 && i % 7 > 3 && Math.floor(i / 7) < 3 && i % 7 > 3) ||
            (Math.floor(i / 7) > 3 && i % 7 < 3 && Math.floor(i / 7) > 3);
          const isRandom = Math.sin(data.charCodeAt(i % data.length) * (i + 1)) > 0;
          return (
            <div
              key={i}
              className="rounded-[1px]"
              style={{ background: isCorner || isRandom ? "#000" : "#fff" }}
            />
          );
        })}
      </div>
    </div>
  );
}

function EventPass({
  data,
}: {
  data: { name: string; email: string; phone: string; branch: string; year: string; rollNo: string; event: (typeof EVENTS)[0]; passId: string };
}) {
  const handleDownload = () => {
    toast.success("Pass downloaded! (Demo mode)", { icon: "📥" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", damping: 20 }}
      className="max-w-md mx-auto"
    >
      {/* Pass Card */}
      <div className="qr-pass rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        {/* Gradient top strip */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${data.event.color}, #3b82f6, #06b6d4)` }}
        />

        {/* Header */}
        <div
          className="px-6 py-5 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${data.event.color}15, #0a0a0a)` }}
        >
          <div className="absolute inset-0 flex items-center justify-end pr-4 opacity-10">
            <span className="text-[80px] font-bold" style={{ fontFamily: "Space Grotesk", color: data.event.color }}>
              {data.event.category[0]}
            </span>
          </div>
          <div className="relative z-10">
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-lg mb-3 inline-block"
              style={{ background: `${data.event.color}20`, color: data.event.color, border: `1px solid ${data.event.color}30` }}
            >
              {data.event.category}
            </span>
            <h2 className="text-xl font-bold text-white mb-0.5" style={{ fontFamily: "Space Grotesk" }}>
              {data.event.title}
            </h2>
            <p className="text-text-secondary text-sm">{data.event.venue}</p>
          </div>
        </div>

        {/* Perforation */}
        <div className="relative flex items-center my-0" style={{ borderTop: "1px dashed rgba(255,255,255,0.08)" }}>
          <div className="absolute -left-3 w-6 h-6 rounded-full" style={{ background: "#050505" }} />
          <div className="absolute -right-3 w-6 h-6 rounded-full" style={{ background: "#050505" }} />
        </div>

        {/* Main Body */}
        <div className="px-6 py-5 flex gap-5 items-center" style={{ background: "#111111" }}>
          {/* Info */}
          <div className="flex-1">
            <p className="text-text-muted text-xs uppercase tracking-wider mb-1">Attendee</p>
            <p className="text-white font-bold text-lg mb-0.5" style={{ fontFamily: "Space Grotesk" }}>{data.name}</p>
            <p className="text-text-secondary text-sm">{data.branch} · {data.year}</p>
            <p className="text-text-muted text-xs font-mono mt-1">{data.rollNo}</p>

            <div className="mt-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <Calendar size={11} className="text-accent-purple" />
                <span>{data.event.date} · {data.event.time}</span>
              </div>
            </div>
          </div>

          {/* QR */}
          <div className="flex flex-col items-center gap-2">
            <QRCodePlaceholder data={data.passId} />
            <p className="text-text-muted text-[10px] font-mono">{data.passId.slice(0, 16)}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 flex items-center justify-between" style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-center gap-1.5">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-green-400 text-xs">Valid Pass</span>
          </div>
          <p className="text-text-muted text-xs">TSEC Cultural Committee</p>
        </div>
      </div>

      {/* Download Button */}
      <motion.button
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleDownload}
        className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
        data-cursor-hover
      >
        <Download size={16} />
        Download Pass
      </motion.button>
    </motion.div>
  );
}

const STEPS = [
  { title: "Personal Info", icon: User },
  { title: "Event Details", icon: Calendar },
  { title: "Your Pass", icon: CheckCircle },
];

const YEARS = ["First Year", "Second Year", "Third Year", "Fourth Year"];
const BRANCHES = ["Computer Engineering", "Information Technology", "Electronics Engineering", "Mechanical Engineering", "Civil Engineering"];

function RegisterFormContent() {
  const searchParams = useSearchParams();
  const preselectedEvent = searchParams.get("event");

  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", branch: "", year: "",
    rollNo: "", eventId: preselectedEvent || EVENTS[0].id,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passId, setPassId] = useState("");

  const selectedEvent = EVENTS.find((e) => e.eventId === formData.eventId) || EVENTS.find((e) => e.id === formData.eventId) || EVENTS[0];

  const update = (key: string, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.includes("@")) errs.email = "Valid email required";
    if (formData.phone.length < 10) errs.phone = "Valid phone required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.branch) errs.branch = "Branch is required";
    if (!formData.year) errs.year = "Year is required";
    if (!formData.rollNo.trim()) errs.rollNo = "Roll number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const nextStep = async () => {
    if (step === 0 && !validateStep1()) return;
    if (step === 1 && !validateStep2()) return;
    if (step === 1) {
      try {
        const res = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (data.success) {
          setPassId(data.data.id);
          toast.success("Registration successful! 🎉");
        } else {
          toast.error(data.details || data.error || "Registration failed");
          return;
        }
      } catch (err) {
        toast.error("An error occurred during registration");
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const FormField = ({
    label, name, type = "text", placeholder, options,
  }: {
    label: string; name: string; type?: string; placeholder?: string; options?: string[];
  }) => (
    <div>
      <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">{label}</label>
      {options ? (
        <select
          value={formData[name as keyof typeof formData]}
          onChange={(e) => update(name, e.target.value)}
          className="form-input"
          style={{ background: "#111111" }}
        >
          <option value="">Select {label}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          value={formData[name as keyof typeof formData]}
          onChange={(e) => update(name, e.target.value)}
          placeholder={placeholder}
          className="form-input"
        />
      )}
      {errors[name] && (
        <p className="text-red-400 text-xs mt-1">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-16 max-w-lg mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Register for{" "}
            <span className="gradient-text">Event</span>
          </h1>
          <p className="text-text-secondary">Complete the form to get your QR pass instantly</p>
        </div>

        {/* Steps Progress */}
        <div className="flex items-center gap-0 mb-10">
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1.5">
                <motion.div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-semibold transition-all duration-300"
                  animate={{
                    background: step >= i ? "linear-gradient(135deg, #8b5cf6, #3b82f6)" : "rgba(255,255,255,0.05)",
                    color: step >= i ? "#fff" : "#52525b",
                    scale: step === i ? 1.1 : 1,
                  }}
                >
                  {step > i ? <CheckCircle size={16} /> : <s.icon size={14} />}
                </motion.div>
                <span className={`text-[10px] hidden sm:block ${step >= i ? "text-white" : "text-text-muted"}`}>
                  {s.title}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-px mx-2 mt-[-14px]" style={{ background: step > i ? "linear-gradient(90deg, #8b5cf6, #3b82f6)" : "rgba(255,255,255,0.05)" }} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }} className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="text-white font-semibold" style={{ fontFamily: "Space Grotesk" }}>Personal Information</h2>
              <FormField label="Full Name" name="name" placeholder="John Doe" />
              <FormField label="Email Address" name="email" type="email" placeholder="john@tsec.edu.in" />
              <FormField label="Phone Number" name="phone" type="tel" placeholder="+91 98765 43210" />
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }} className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="text-white font-semibold" style={{ fontFamily: "Space Grotesk" }}>Academic Details</h2>
              <FormField label="Branch" name="branch" options={BRANCHES} />
              <FormField label="Year" name="year" options={YEARS} />
              <FormField label="Roll Number" name="rollNo" placeholder="e.g. 22CE001" />
              <div>
                <label className="text-text-secondary text-xs uppercase tracking-wider mb-1.5 block">Select Event</label>
                <select
                  value={formData.eventId}
                  onChange={(e) => update("eventId", e.target.value)}
                  className="form-input"
                  style={{ background: "#111111" }}
                >
                  {EVENTS.map((e) => (
                    <option key={e.id} value={e.id}>{e.title} — {e.price}</option>
                  ))}
                </select>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
              {/* Success confetti-like */}
              <div className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #8b5cf6, #3b82f6)" }}
                >
                  <CheckCircle size={28} className="text-white" />
                </motion.div>
                <h2 className="text-white font-bold text-xl mb-1" style={{ fontFamily: "Space Grotesk" }}>You're Registered! 🎉</h2>
                <p className="text-text-secondary text-sm">Show this pass at the event entrance</p>
              </div>
              <EventPass
                data={{
                  ...formData,
                  event: selectedEvent,
                  passId,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        {step < 2 && (
          <div className="flex gap-3 mt-6">
            {step > 0 && (
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setStep((s) => s - 1)}
                className="btn-ghost flex items-center gap-2 flex-1"
                data-cursor-hover
              >
                <ArrowLeft size={14} /> Back
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={nextStep}
              className="btn-primary flex items-center justify-center gap-2 flex-1"
              data-cursor-hover
            >
              {step === 1 ? "Generate Pass" : "Continue"}
              <ArrowRight size={14} />
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterFormContent />
    </Suspense>
  );
}
