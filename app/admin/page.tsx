"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, Pencil, Trash2, Download, BarChart3, Users, Calendar,
  Image, Award, Bell, Search, X, CheckCircle, AlertTriangle,
} from "lucide-react";
import { EVENTS, COMMITTEE_MEMBERS, CERTIFICATES } from "@/lib/data";
import toast from "react-hot-toast";

const ADMIN_TABS = [
  { id: "events", label: "Events", icon: Calendar },
  { id: "gallery", label: "Gallery", icon: Image },
  { id: "registrations", label: "Registrations", icon: Users },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

// Demo registrations
const DEMO_REGISTRATIONS = [
  { id: "R001", name: "Arjun Sharma", email: "arjun@tsec.edu.in", event: "Freshers' Fiesta 2025", date: "2025-08-01", status: "confirmed" },
  { id: "R002", name: "Pooja Nair", email: "pooja@tsec.edu.in", event: "Euphoria — Music Night", date: "2025-08-01", status: "confirmed" },
  { id: "R003", name: "Rahul Mehta", email: "rahul@tsec.edu.in", event: "Nebula — Techno-Cultural Fest", date: "2025-08-02", status: "pending" },
  { id: "R004", name: "Sneha Iyer", email: "sneha@tsec.edu.in", event: "Tandav — Dance Competition", date: "2025-08-02", status: "confirmed" },
  { id: "R005", name: "Dev Patel", email: "dev@tsec.edu.in", event: "Freshers' Fiesta 2025", date: "2025-08-03", status: "cancelled" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("events");
  const [searchQuery, setSearchQuery] = useState("");
  const [events, setEvents] = useState(EVENTS);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", category: "", date: "", venue: "", price: "" });

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    toast.success("Event deleted");
  };

  const handleAddEvent = () => {
    if (!newEvent.title || !newEvent.category) {
      toast.error("Please fill required fields");
      return;
    }
    const event = { ...EVENTS[0], ...newEvent, id: `ev${Date.now()}`, registered: 0, featured: false, status: "upcoming" };
    setEvents((prev) => [...prev, event as any]);
    setShowAddEvent(false);
    setNewEvent({ title: "", category: "", date: "", venue: "", price: "" });
    toast.success("Event added! 🎉");
  };

  const handleExportCSV = () => {
    toast.success("CSV exported! (Demo mode)", { icon: "📊" });
  };

  const filteredEvents = events.filter((e) =>
    e.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-accent-purple/20 text-accent-purple border border-accent-purple/30">
                Admin Panel
              </span>
            </div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "Space Grotesk" }}>Management Console</h1>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleExportCSV}
              className="btn-ghost flex items-center gap-2 text-sm"
              data-cursor-hover
            >
              <Download size={14} /> Export CSV
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAddEvent(true)}
              className="btn-primary flex items-center gap-2 text-sm"
              data-cursor-hover
            >
              <Plus size={14} /> Add Event
            </motion.button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto no-scrollbar pb-1">
          {ADMIN_TABS.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium flex-shrink-0 transition-all duration-200 ${
                activeTab === tab.id ? "bg-accent-purple/20 text-white border border-accent-purple/30" : "glass-light text-text-secondary hover:text-white"
              }`}
              data-cursor-hover
            >
              <tab.icon size={14} />
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input pl-10 py-2.5 text-sm"
          />
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === "events" && (
            <motion.div key="events" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["Event", "Category", "Date", "Registered", "Price", "Status", "Actions"].map((h) => (
                          <th key={h} className="text-left px-5 py-3.5 text-text-muted text-xs uppercase tracking-wider font-medium whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEvents.map((event, i) => (
                        <motion.tr
                          key={event.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: i * 0.04 }}
                          className="border-b border-white/3 hover:bg-white/2 transition-colors group"
                        >
                          <td className="px-5 py-3.5">
                            <div>
                              <p className="text-white font-medium text-sm">{event.title}</p>
                              <p className="text-text-muted text-xs">{event.venue}</p>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className="px-2 py-0.5 rounded-lg text-xs" style={{ background: `${event.color}20`, color: event.color }}>
                              {event.category}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs whitespace-nowrap">{event.date}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{event.registered}/{event.capacity}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{event.price}</td>
                          <td className="px-5 py-3.5">
                            <span className="flex items-center gap-1.5 text-xs text-green-400">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                              Active
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="w-7 h-7 glass-light rounded-lg flex items-center justify-center text-text-muted hover:text-white transition-colors" title="Edit">
                                <Pencil size={12} />
                              </button>
                              <button
                                onClick={() => handleDeleteEvent(event.id)}
                                className="w-7 h-7 glass-light rounded-lg flex items-center justify-center text-text-muted hover:text-red-400 transition-colors"
                                title="Delete"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredEvents.length === 0 && (
                  <div className="text-center py-10 text-text-muted text-sm">No events found</div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === "registrations" && (
            <motion.div key="registrations" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["ID", "Name", "Email", "Event", "Date", "Status"].map((h) => (
                          <th key={h} className="text-left px-5 py-3.5 text-text-muted text-xs uppercase tracking-wider font-medium whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {DEMO_REGISTRATIONS.map((reg, i) => (
                        <motion.tr key={reg.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-3.5 font-mono text-xs text-text-muted">{reg.id}</td>
                          <td className="px-5 py-3.5 text-white font-medium text-sm">{reg.name}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{reg.email}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{reg.event}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{reg.date}</td>
                          <td className="px-5 py-3.5">
                            <span className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                              reg.status === "confirmed" ? "bg-green-500/10 text-green-400" :
                              reg.status === "pending" ? "bg-yellow-500/10 text-yellow-400" :
                              "bg-red-500/10 text-red-400"
                            }`}>
                              {reg.status}
                            </span>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "certificates" && (
            <motion.div key="certs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["Certificate ID", "Student", "Event", "Position", "Issued"].map((h) => (
                          <th key={h} className="text-left px-5 py-3.5 text-text-muted text-xs uppercase tracking-wider font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {CERTIFICATES.map((cert, i) => (
                        <motion.tr key={cert.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }} className="border-b border-white/3 hover:bg-white/2 transition-colors">
                          <td className="px-5 py-3.5 font-mono text-xs text-accent-purple">{cert.id}</td>
                          <td className="px-5 py-3.5 text-white font-medium text-sm">{cert.studentName}</td>
                          <td className="px-5 py-3.5 text-text-secondary text-xs">{cert.event}</td>
                          <td className="px-5 py-3.5">
                            <span className="px-2 py-0.5 rounded-lg text-xs bg-accent-purple/10 text-accent-purple">{cert.position}</span>
                          </td>
                          <td className="px-5 py-3.5 text-text-muted text-xs">{cert.date}</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {(activeTab === "gallery" || activeTab === "analytics") && (
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="glass-card rounded-2xl p-12 text-center">
                <div className="text-4xl mb-4">🚧</div>
                <p className="text-white font-semibold text-lg mb-2">Coming Soon</p>
                <p className="text-text-secondary text-sm">This section is under development.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {showAddEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}
            onClick={() => setShowAddEvent(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md glass-card rounded-2xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-bold" style={{ fontFamily: "Space Grotesk" }}>Add New Event</h3>
                <button onClick={() => setShowAddEvent(false)} className="text-text-muted hover:text-white" data-cursor-hover><X size={16} /></button>
              </div>
              <div className="space-y-3">
                {[
                  { key: "title", label: "Event Title", placeholder: "e.g. Music Night 2025" },
                  { key: "category", label: "Category", placeholder: "e.g. Music" },
                  { key: "date", label: "Date", type: "date" },
                  { key: "venue", label: "Venue", placeholder: "e.g. TSEC Auditorium" },
                  { key: "price", label: "Price", placeholder: "e.g. Free or ₹199" },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="text-text-secondary text-xs uppercase tracking-wider mb-1 block">{f.label}</label>
                    <input
                      type={f.type || "text"}
                      value={newEvent[f.key as keyof typeof newEvent]}
                      onChange={(e) => setNewEvent((p) => ({ ...p, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="form-input"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setShowAddEvent(false)} className="btn-ghost flex-1 text-sm">Cancel</button>
                <button onClick={handleAddEvent} className="btn-primary flex-1 text-sm" data-cursor-hover>Add Event</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
