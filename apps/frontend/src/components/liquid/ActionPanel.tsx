"use client";

/**
 * ActionPanel — Quick-action cards with animated feedback.
 */

import { useState } from "react";
import { FileText, PackagePlus, CloudRain, Download, BrainCircuit, RefreshCw, Loader2, CheckCircle2, Zap } from "lucide-react";
import { motion } from "motion/react";
import mockData from "./mockData.json";

interface ActionItem { id: string; label: string; icon: string; color: string; description: string }

const icons: Record<string, React.ElementType> = { FileText, PackagePlus, CloudRain, Download, BrainCircuit, RefreshCw };
const palette: Record<string, { bg: string; fg: string; border: string }> = {
  blue:   { bg: "rgba(99,102,241,.1)", fg: "#6366f1", border: "rgba(99,102,241,.2)" },
  green:  { bg: "rgba(16,185,129,.1)", fg: "#10b981", border: "rgba(16,185,129,.2)" },
  purple: { bg: "rgba(168,85,247,.1)", fg: "#a855f7", border: "rgba(168,85,247,.2)" },
  orange: { bg: "rgba(245,158,11,.1)", fg: "#f59e0b", border: "rgba(245,158,11,.2)" },
  pink:   { bg: "rgba(236,72,153,.1)", fg: "#ec4899", border: "rgba(236,72,153,.2)" },
  cyan:   { bg: "rgba(34,211,238,.1)", fg: "#22d3ee", border: "rgba(34,211,238,.2)" },
};

export default function ActionPanel({ data, onAction }: { data?: ActionItem[]; onAction?: (id: string) => void }) {
  const actions = data ?? mockData.actions;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());

  const click = async (a: ActionItem) => {
    if (activeId) return;
    setActiveId(a.id);
    onAction?.(a.id);
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
    setDoneIds(p => new Set(p).add(a.id));
    setActiveId(null);
    setTimeout(() => setDoneIds(p => { const n = new Set(p); n.delete(a.id); return n; }), 3000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Panel de Acciones</h2>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground"><Zap size={12} className="text-amber-400"/>Acciones rápidas potenciadas por IA</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {actions.map((a, i) => {
          const Icon = icons[a.icon] ?? BrainCircuit;
          const c = palette[a.color] ?? palette.blue;
          const loading = activeId === a.id;
          const done = doneIds.has(a.id);
          return (
            <motion.button key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .06 }}
              onClick={() => click(a)} disabled={!!activeId && !loading}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/60 p-5 text-left transition-all hover:border-ring disabled:opacity-40"
              style={loading ? { borderColor: c.fg, boxShadow: `0 0 24px ${c.bg}` } : undefined}>
              {loading && <div className="absolute inset-0 animate-pulse" style={{ backgroundColor: c.bg }}/>}
              <div className="relative z-10">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex size-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                    {loading ? <Loader2 size={20} style={{ color: c.fg }} className="animate-spin"/> :
                     done    ? <CheckCircle2 size={20} className="text-emerald-400"/> :
                               <Icon size={20} style={{ color: c.fg }}/>}
                  </div>
                  {done && <span className="text-[10px] font-semibold uppercase text-emerald-400">✓ Hecho</span>}
                </div>
                <h3 className="font-semibold">{a.label}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{a.description}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
