"use client";

/**
 * WeatherChart — Recharts-powered weather dashboard for Liquid UI.
 * Falls back to mockData when no live data is provided.
 */

import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Thermometer, Droplets, Wind, Sun, Eye } from "lucide-react";
import { motion } from "motion/react";
import mockData from "./mockData.json";

interface WeatherData {
  city?: string;
  current?: { temp: number; humidity: number; wind: number; condition: string; feelsLike: number; uvIndex: number };
  forecast?: Array<{ day: string; high: number; low: number; humidity: number; rain: number }>;
}

const StatCard = ({ icon: Icon, label, value, unit, color }: {
  icon: React.ElementType; label: string; value: number | string; unit: string; color: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
    className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-3"
  >
    <div className="flex size-10 items-center justify-center rounded-lg" style={{ backgroundColor: `${color}18` }}>
      <Icon size={20} style={{ color }} />
    </div>
    <div>
      <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-xl font-bold">{value}<span className="ml-1 text-xs font-normal text-muted-foreground">{unit}</span></p>
    </div>
  </motion.div>
);

export default function WeatherChart({ data }: { data?: WeatherData }) {
  const w = data ?? mockData.weather;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Clima en Tiempo Real</h2>
          <p className="text-sm text-muted-foreground">📍 {w.city}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-black">{w.current?.temp}°</p>
          <p className="text-xs text-muted-foreground">{w.current?.condition}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <StatCard icon={Thermometer} label="Sensación" value={w.current?.feelsLike ?? 0} unit="°C" color="#ef4444" />
        <StatCard icon={Droplets} label="Humedad" value={w.current?.humidity ?? 0} unit="%" color="#3b82f6" />
        <StatCard icon={Wind} label="Viento" value={w.current?.wind ?? 0} unit="km/h" color="#22d3ee" />
        <StatCard icon={Sun} label="UV Index" value={w.current?.uvIndex ?? 0} unit="" color="#f59e0b" />
      </div>

      <div className="rounded-xl border border-border bg-card/60 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Eye size={14} className="text-indigo-400" /> Pronóstico 7 Días</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={w.forecast}>
            <defs>
              <linearGradient id="gHi" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={.3}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient>
              <linearGradient id="gLo" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={.3}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
            <Area type="monotone" dataKey="high" stroke="#ef4444" fill="url(#gHi)" strokeWidth={2} dot={{ fill: "#ef4444", r: 3 }} />
            <Area type="monotone" dataKey="low" stroke="#6366f1" fill="url(#gLo)" strokeWidth={2} dot={{ fill: "#6366f1", r: 3 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl border border-border bg-card/60 p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Droplets size={14} className="text-cyan-400" /> Probabilidad de Lluvia</div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={w.forecast}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={11} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} unit="%" />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="rain" fill="#22d3ee" radius={[4, 4, 0, 0]} name="Lluvia %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
