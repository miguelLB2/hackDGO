"use client";

/**
 * LiquidContainer — The core A2UI dynamic switcher.
 *
 * This is the heart of Liquid UI: the AI agent calls `renderLiquidComponent`
 * via CopilotKit and this container renders the requested component with
 * the provided data. It also supports manual navigation via tabs.
 */

import { useState, useCallback } from "react";
import { Cloud, Package, Zap, LayoutDashboard, Loader2, Sparkles, Bot, Wrench, SearchCode, Database, TerminalSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import WeatherChart from "./WeatherChart";
import InventoryTable from "./InventoryTable";
import ActionPanel from "./ActionPanel";

export type LiquidView = "dashboard" | "weather" | "inventory" | "actions" | "inspector";

interface LiquidContainerProps {
  /** Externally controlled active view (set by CopilotKit agent) */
  activeView?: LiquidView;
  /** Message from the agent to display above the content */
  agentMessage?: string;
  /** Whether the agent is currently generating the UI */
  isLoading?: boolean;
  /** Data payload from MCP or mock */
  data?: Record<string, unknown>;
  /** Called when user manually switches views */
  onViewChange?: (view: LiquidView) => void;
}

const tabs: { key: LiquidView; label: string; icon: React.ElementType }[] = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "inspector", label: "Inspector", icon: Wrench },
  { key: "weather",   label: "Clima",     icon: Cloud },
  { key: "inventory", label: "Inventario", icon: Package },
  { key: "actions",   label: "Acciones",  icon: Zap },
];

function DashboardView({ onNavigate }: { onNavigate: (v: LiquidView) => void }) {
  const cards: { key: LiquidView; title: string; desc: string; icon: React.ElementType; color: string }[] = [
    { key: "inspector", title: "Inspector MCP", desc: "Explora y prueba herramientas del backend", icon: SearchCode, color: "text-purple-400 bg-purple-500/10 border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]" },
    { key: "weather",   title: "Clima",      desc: "Pronóstico en tiempo real interactivo", icon: Cloud,   color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]" },
    { key: "inventory", title: "Inventario", desc: "Gestión inteligente y alertas de stock",           icon: Package, color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]" },
    { key: "actions",   title: "Acciones",   desc: "Operaciones rápidas potenciadas por IA",             icon: Zap,     color: "text-amber-400 bg-amber-500/10 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.15)]" },
  ];

  return (
    <div className="space-y-8 relative">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="py-10 text-center relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.2)] backdrop-blur-md">
          <Sparkles size={14} className="text-indigo-400" /> Generative UI Command Center
        </motion.div>
        <h1 className="text-5xl font-black tracking-tight lg:text-7xl mb-4">
          <span className="bg-gradient-to-br from-white via-indigo-200 to-indigo-500 bg-clip-text text-transparent drop-shadow-sm">Liquid UI</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-indigo-200/70 leading-relaxed font-light">
          Interfaz central impulsada por <strong className="text-indigo-300">MCP</strong>,{" "}
          <strong className="text-indigo-300">A2UI</strong> y <strong className="text-indigo-300">AG-UI</strong>.
          Control total del backend y visualizaciones generadas por IA.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 relative z-10">
        {cards.map((c, i) => (
          <motion.button key={c.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .1, type: "spring", stiffness: 200 }}
            onClick={() => onNavigate(c.key)}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-black/40 p-6 text-left transition-all hover:border-white/10 hover:bg-white/[0.02] backdrop-blur-xl active:scale-[.98]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className={`mb-4 flex size-14 items-center justify-center rounded-2xl border ${c.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
              <c.icon size={28} />
            </div>
            <h3 className="text-lg font-bold text-white/90">{c.title}</h3>
            <p className="mt-1 text-sm text-white/50">{c.desc}</p>
          </motion.button>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-4 rounded-2xl border border-emerald-500/20 bg-black/40 p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(16,185,129,0.05)] relative z-10">
        <div className="flex size-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <Bot size={20} className="text-emerald-400" />
        </div>
        <div className="flex-1">
          <p className="text-base font-semibold text-white/90">Agente IA Conectado</p>
          <p className="text-xs text-emerald-200/60 mt-0.5">Listo para recibir comandos y renderizar componentes →</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 border border-emerald-500/20">
          <span className="size-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Online</span>
        </div>
      </motion.div>
    </div>
  );
}

function InspectorView({ onNavigate }: { onNavigate: (v: LiquidView) => void }) {
  const mcpTools = [
    { name: "get-weather", desc: "Fetches current weather for a specific city.", args: "{ city: string }", icon: Cloud },
    { name: "get-inventory", desc: "Fetches the current intelligent inventory status.", args: "{ }", icon: Database },
  ];

  const genUIWidgets = [
    { name: "WeatherChart", desc: "Componente React para visualizar el clima", view: "weather" as LiquidView },
    { name: "InventoryTable", desc: "Tabla interactiva de inventario inteligente", view: "inventory" as LiquidView },
    { name: "ActionPanel", desc: "Panel de acciones rápidas", view: "actions" as LiquidView },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-3xl font-black text-white/90 flex items-center gap-3">
          <SearchCode className="text-purple-400" size={32} />
          MCP Inspector
        </h2>
        <p className="text-sm text-white/50 mt-2">Prueba manual de herramientas de backend y componentes de interfaz gráfica (Widgets) sin intervención del agente IA.</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-indigo-300 flex items-center gap-2">
          <TerminalSquare size={18} /> Herramientas de Servidor MCP (Backend)
        </h3>
        <div className="grid gap-3">
          {mcpTools.map(t => (
            <div key={t.name} className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
              <div className="flex size-10 items-center justify-center rounded-lg bg-indigo-500/20 border border-indigo-500/30">
                <t.icon size={20} className="text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="font-mono text-sm font-bold text-white/90">{t.name}</p>
                <p className="text-xs text-white/50 mt-1">{t.desc}</p>
              </div>
              <div className="font-mono text-[10px] text-purple-300 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">
                {t.args}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-cyan-300 flex items-center gap-2">
          <LayoutDashboard size={18} /> GenUI Widgets (Frontend)
        </h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {genUIWidgets.map(w => (
            <button key={w.name} onClick={() => onNavigate(w.view)} className="group text-left rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all">
              <p className="font-mono text-sm font-bold text-cyan-400 group-hover:text-cyan-300">{w.name}</p>
              <p className="text-xs text-white/50 mt-1">{w.desc}</p>
              <div className="mt-4 flex items-center text-[10px] uppercase font-bold text-white/30 group-hover:text-white/70">
                Lanzar Widget →
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LiquidContainer({
  activeView: externalView,
  agentMessage,
  isLoading,
  data,
  onViewChange,
}: LiquidContainerProps) {
  const [internalView, setInternalView] = useState<LiquidView>("dashboard");
  const view = externalView ?? internalView;

  const navigate = useCallback((v: LiquidView) => {
    setInternalView(v);
    onViewChange?.(v);
  }, [onViewChange]);

  return (
    <div className="flex h-full flex-col bg-[#050505] text-white overflow-hidden">
      {/* Premium Glass Header / Tab Bar */}
      <div className="relative z-20 flex items-center gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3 backdrop-blur-2xl">
        {tabs.map(t => {
          const isActive = view === t.key;
          return (
            <button key={t.key} onClick={() => navigate(t.key)}
              className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 overflow-hidden ${
                isActive
                  ? "text-white"
                  : "text-white/40 hover:text-white/80 hover:bg-white/5"
              }`}>
              {isActive && (
                <motion.div layoutId="activeTab" className="absolute inset-0 bg-indigo-500/20 border border-indigo-500/30 rounded-xl" transition={{ type: "spring", stiffness: 300, damping: 25 }} />
              )}
              <t.icon size={16} className={`relative z-10 ${isActive ? "text-indigo-400" : ""}`} />
              <span className="relative z-10">{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* Agent Message Banner - Floating */}
      <AnimatePresence>
        {agentMessage && (
          <motion.div initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute left-1/2 top-20 z-30 -translate-x-1/2 flex items-center gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-950/80 px-5 py-3 shadow-[0_10px_40px_rgba(99,102,241,0.3)] backdrop-blur-xl">
            <Bot size={18} className="shrink-0 text-indigo-400" />
            <p className="text-sm font-medium text-indigo-100">{agentMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Area */}
      <div className="relative flex-1 overflow-auto p-6 md:p-10 lg:p-14">
        {isLoading ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="relative flex size-24 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-indigo-500/20" />
              <div className="absolute inset-0 rounded-full border-t-2 border-indigo-400 animate-spin" />
              <Loader2 size={32} className="animate-spin text-indigo-300 opacity-50" />
            </div>
            <p className="mt-6 font-mono text-sm uppercase tracking-widest text-indigo-300/70 animate-pulse">Sintetizando UI...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={view} initial={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }} transition={{ duration: .3, ease: "easeOut" }} className="h-full">
              {view === "dashboard" && <DashboardView onNavigate={navigate} />}
              {view === "inspector" && <InspectorView onNavigate={navigate} />}
              {view === "weather"   && <WeatherChart data={data as never} />}
              {view === "inventory" && <InventoryTable data={data as never} />}
              {view === "actions"   && <ActionPanel data={data as never} />}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
