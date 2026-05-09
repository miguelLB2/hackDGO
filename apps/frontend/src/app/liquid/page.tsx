"use client";

/**
 * /liquid — Liquid UI route.
 *
 * A standalone Generative UI surface that uses the same CopilotKit provider
 * as the leads canvas but renders Liquid UI components via the AI agent.
 */

import { useCallback, useState } from "react";
import { z } from "zod";
import {
  CopilotChatConfigurationProvider,
  CopilotSidebar,
  useAgent,
  useConfigureSuggestions,
  useDefaultRenderTool,
  useFrontendTool,
} from "@copilotkit/react-core/v2";

import { LiquidContainer, type LiquidView } from "@/components/liquid";
import { WeatherChart, InventoryTable, ActionPanel } from "@/components/liquid";
import { ToolFallbackCard } from "@/components/copilot/ToolFallbackCard";
import { ThreadsDrawer } from "@/components/threads-drawer";
import drawerStyles from "@/components/threads-drawer/threads-drawer.module.css";
import mockData from "@/components/liquid/mockData.json";

/* ── Agent hook: Liquid UI skills ──────────────────────────── */
function LiquidAgentActions() {
  const { agent } = useAgent();
  const [activeView, setActiveView] = useState<LiquidView>("dashboard");
  const [agentMessage, setAgentMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useConfigureSuggestions({
    available: "before-first-message",
    suggestions: [
      { title: "Muestra el clima",      message: "Muéstrame el clima en Durango con gráficas interactivas." },
      { title: "Ver inventario",         message: "Muéstrame la tabla de inventario inteligente." },
      { title: "Panel de acciones",      message: "Abre el panel de acciones rápidas de IA." },
      { title: "Análisis de inventario", message: "Analiza el inventario y dime qué items necesitan reabastecimiento urgente." },
    ],
  });

  // Core A2UI action: the agent decides what to render
  useFrontendTool({
    name: "renderLiquidComponent",
    description:
      "Renders a Liquid UI component dynamically. Use this to show weather charts, inventory tables, or action panels. Available components: 'weather', 'inventory', 'actions', 'dashboard'.",
    parameters: z.object({
      componentName: z.enum(["weather", "inventory", "actions", "dashboard"]),
      message: z.string().optional().describe("Optional agent message to display above the content"),
    }),
    handler: async ({ componentName, message }) => {
      setIsLoading(true);
      setAgentMessage(message ?? `Mostrando: ${componentName}`);
      await new Promise((r) => setTimeout(r, 600));
      setActiveView(componentName);
      setIsLoading(false);
      return `Rendered "${componentName}" successfully.`;
    },
    render: ({ args, status }) => {
      if (status === "executing") return <div className="my-2 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-2.5 py-1 text-[11px] text-muted-foreground"><span className="size-1.5 animate-pulse rounded-full bg-indigo-400"/><span className="font-mono">Renderizando {args.componentName}…</span></div>;
      return null;
    },
  });

  // Inline renderers for chat
  useFrontendTool({
    name: "renderWeatherInline",
    description: "Render an inline weather chart in the chat. Shows the current Durango forecast.",
    parameters: z.object({}),
    render: () => <div className="my-2 max-w-lg"><WeatherChart /></div>,
  });

  useFrontendTool({
    name: "renderInventoryInline",
    description: "Render an inline inventory table in the chat. Shows current stock levels.",
    parameters: z.object({}),
    render: () => <div className="my-2 max-w-lg"><InventoryTable /></div>,
  });

  useFrontendTool({
    name: "renderActionsInline",
    description: "Render the action panel inline in the chat.",
    parameters: z.object({}),
    render: () => <div className="my-2 max-w-lg"><ActionPanel /></div>,
  });

  // Analysis tool
  useFrontendTool({
    name: "analyzeInventory",
    description: "Analyze the inventory and return insights about stock levels, critical items, and recommendations.",
    parameters: z.object({}),
    handler: async () => {
      const items = mockData.inventory.items;
      const critical = items.filter((i) => i.status === "critical");
      const low = items.filter((i) => i.status === "low");
      const totalValue = items.reduce((s, i) => s + i.stock * i.price, 0);

      setActiveView("inventory");
      setAgentMessage(`📊 ${critical.length} críticos, ${low.length} bajos. Valor: $${totalValue.toFixed(2)}`);

      return {
        totalItems: items.length,
        criticalItems: critical.map((i) => i.name),
        lowItems: low.map((i) => i.name),
        totalValue,
        recommendation: critical.length > 0 ? `URGENTE: Reabastecer ${critical.map((i) => i.name).join(", ")}` : "Inventario OK",
      };
    },
  });

  useDefaultRenderTool({
    render: ({ name, status, result, parameters }) => (
      <ToolFallbackCard name={name} status={status} result={result} parameters={parameters} />
    ),
  });

  return (
    <main className="flex h-screen flex-col bg-background">
      <LiquidContainer
        activeView={activeView}
        agentMessage={agentMessage}
        isLoading={isLoading}
        onViewChange={(v) => { setActiveView(v); setAgentMessage(""); }}
      />
    </main>
  );
}

/* ── Page wrapper ────────────────────────────────── */
function LiquidPage() {
  return (
    <div className={drawerStyles.layout}>
      <div className={drawerStyles.mainPanel} style={{ marginLeft: 0 }}>
        <CopilotChatConfigurationProvider agentId="default">
          <LiquidAgentActions />
          <CopilotSidebar
            defaultOpen
            width={420}
            input={{ disclaimer: () => null, className: "pb-6" }}
          />
        </CopilotChatConfigurationProvider>
      </div>
    </div>
  );
}

export default function Page() {
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  if (!mounted) { typeof window !== "undefined" && setTimeout(() => setMounted(true), 0); return null; }
  return <LiquidPage />;
}
