"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users, CalendarDays, Award, TrendingUp, Activity, Bell, BarChart3,
  ArrowUpRight, Trophy, Clock, CheckCircle,
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { DASHBOARD_STATS, ACTIVITY_FEED, CHART_DATA, COMMITTEE_MEMBERS, EVENTS } from "@/lib/data";
import { formatNumber } from "@/lib/utils";
import SectionHeader from "@/components/shared/SectionHeader";

const STAT_CARDS = [
  { label: "Total Students", value: DASHBOARD_STATS.totalStudents, icon: Users, color: "#8b5cf6", change: "+12%" },
  { label: "Events This Year", value: DASHBOARD_STATS.totalEvents, icon: CalendarDays, color: "#3b82f6", change: "+8%" },
  { label: "Certificates", value: DASHBOARD_STATS.totalCertificates, icon: Award, color: "#06b6d4", change: "+23%" },
  { label: "Total Attendees", value: DASHBOARD_STATS.totalAttendees, icon: TrendingUp, color: "#ec4899", change: "+18%" },
];

const LEADERBOARD = [
  { rank: 1, name: "Arjun Sharma", points: 980, events: 12, icon: "🥇" },
  { rank: 2, name: "Pooja Nair", points: 845, events: 10, icon: "🥈" },
  { rank: 3, name: "Rahul Mehta", points: 780, events: 9, icon: "🥉" },
  { rank: 4, name: "Sneha Iyer", points: 650, events: 8, icon: "4️⃣" },
  { rank: 5, name: "Dev Patel", points: 520, events: 7, icon: "5️⃣" },
];

const PIE_COLORS = ["#8b5cf6", "#3b82f6", "#06b6d4", "#ec4899", "#f59e0b", "#10b981"];

function StatCard({ stat, index }: { stat: (typeof STAT_CARDS)[0]; index: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const step = Math.ceil(stat.value / 60);
    let curr = 0;
    const timer = setInterval(() => {
      curr = Math.min(curr + step, stat.value);
      setCount(curr);
      if (curr >= stat.value) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-5 relative overflow-hidden group"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 0% 0%, ${stat.color}08, transparent 60%)` }} />
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15` }}>
          <stat.icon size={18} style={{ color: stat.color }} />
        </div>
        <span className="flex items-center gap-1 text-xs text-green-400 glass-light px-2 py-1 rounded-lg">
          <ArrowUpRight size={10} />{stat.change}
        </span>
      </div>
      <p className="text-2xl font-bold text-white mb-0.5" style={{ fontFamily: "Space Grotesk" }}>
        {formatNumber(count)}
      </p>
      <p className="text-text-secondary text-sm">{stat.label}</p>
    </motion.div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-12 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "Space Grotesk" }}>Dashboard</h1>
            <p className="text-text-secondary text-sm mt-1">TSEC Cultural Committee · 2025–26</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-text-secondary text-sm">Live</span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STAT_CARDS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          {/* Line Chart */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold text-sm" style={{ fontFamily: "Space Grotesk" }}>Monthly Registrations</h3>
              <BarChart3 size={16} className="text-text-muted" />
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={CHART_DATA.monthlyRegistrations}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#52525b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#fff", fontSize: 12 }}
                  cursor={{ stroke: "rgba(139,92,246,0.2)", strokeWidth: 1 }}
                />
                <Line type="monotone" dataKey="registrations" stroke="url(#purple-gradient)" strokeWidth={2.5} dot={{ fill: "#8b5cf6", r: 3 }} activeDot={{ r: 5 }} />
                <defs>
                  <linearGradient id="purple-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="glass-card rounded-2xl p-5">
            <h3 className="text-white font-semibold text-sm mb-5" style={{ fontFamily: "Space Grotesk" }}>Events by Category</h3>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={CHART_DATA.eventsByCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={3} dataKey="value">
                  {CHART_DATA.eventsByCategory.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#fff", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-3">
              {CHART_DATA.eventsByCategory.map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Activity Feed */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm" style={{ fontFamily: "Space Grotesk" }}>Recent Activity</h3>
              <Activity size={14} className="text-text-muted" />
            </div>
            <div className="space-y-3">
              {ACTIVITY_FEED.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors group"
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(139,92,246,0.1)" }}>
                    {item.type === "registration" ? <Users size={12} className="text-accent-purple" /> :
                     item.type === "event" ? <CalendarDays size={12} className="text-accent-blue" /> :
                     item.type === "certificate" ? <Award size={12} className="text-accent-cyan" /> :
                     <TrendingUp size={12} className="text-accent-pink" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-white text-xs font-medium">{item.message}</p>
                    <p className="text-text-muted text-[11px] mt-0.5 flex items-center gap-1">
                      <Clock size={9} /> {item.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm" style={{ fontFamily: "Space Grotesk" }}>Leaderboard</h3>
              <Trophy size={14} className="text-accent-purple" />
            </div>
            <div className="space-y-2">
              {LEADERBOARD.map((entry, i) => (
                <motion.div
                  key={entry.rank}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/3 transition-colors"
                >
                  <span className="text-lg flex-shrink-0">{entry.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-medium truncate">{entry.name}</p>
                    <p className="text-text-muted text-[11px]">{entry.events} events</p>
                  </div>
                  <span className="text-accent-purple text-xs font-mono font-semibold">{entry.points}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
