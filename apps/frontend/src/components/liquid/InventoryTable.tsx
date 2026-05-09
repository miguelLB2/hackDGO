"use client";

/**
 * InventoryTable — Sortable, searchable inventory with stock-level bars.
 */

import { useState, useMemo } from "react";
import { Package, AlertTriangle, CheckCircle2, XCircle, Search, ArrowUpDown, Warehouse, Clock } from "lucide-react";
import { motion } from "motion/react";
import mockData from "./mockData.json";

interface Item { id: string; name: string; category: string; stock: number; minStock: number; price: number; status: string }
interface InventoryData { warehouse?: string; lastUpdated?: string; items?: Item[] }

const Badge = ({ status }: { status: string }) => {
  const m: Record<string, { cls: string; label: string; Icon: React.ElementType }> = {
    ok:       { cls: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", label: "Normal", Icon: CheckCircle2 },
    low:      { cls: "bg-amber-500/10 text-amber-400 border-amber-500/20",    label: "Bajo",   Icon: AlertTriangle },
    critical: { cls: "bg-red-500/10 text-red-400 border-red-500/20",           label: "Crítico", Icon: XCircle },
  };
  const c = m[status] ?? m.ok;
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${c.cls}`}><c.Icon size={12}/>{c.label}</span>;
};

const StockBar = ({ stock, minStock }: { stock: number; minStock: number }) => {
  const pct = Math.min((stock / (minStock * 3)) * 100, 100);
  const color = stock <= minStock * 0.5 ? "#ef4444" : stock <= minStock ? "#f59e0b" : "#10b981";
  return (
    <div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted/30">
        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: .7 }} className="h-full rounded-full" style={{ backgroundColor: color }} />
      </div>
      <div className="mt-0.5 flex justify-between text-[9px] text-muted-foreground"><span>{stock} uds</span><span>mín: {minStock}</span></div>
    </div>
  );
};

export default function InventoryTable({ data }: { data?: InventoryData }) {
  const inv = data ?? mockData.inventory;
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Item>("name");
  const [sortAsc, setSortAsc] = useState(true);

  const items = useMemo(() => {
    let f = (inv.items ?? []).filter(i =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase()) ||
      i.id.toLowerCase().includes(search.toLowerCase())
    );
    f.sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (typeof av === "number" && typeof bv === "number") return sortAsc ? av - bv : bv - av;
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return f;
  }, [inv.items, search, sortField, sortAsc]);

  const toggle = (f: keyof Item) => { if (sortField === f) setSortAsc(!sortAsc); else { setSortField(f); setSortAsc(true); } };

  const criticals = items.filter(i => i.status === "critical").length;
  const lows = items.filter(i => i.status === "low").length;
  const totalVal = items.reduce((s, i) => s + i.stock * i.price, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold">Inventario Inteligente</h2>
          <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Warehouse size={12}/>{inv.warehouse}</span>
            <span className="flex items-center gap-1"><Clock size={12}/>Act: {new Date(inv.lastUpdated ?? "").toLocaleTimeString("es-MX")}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {[
            { v: items.length, l: "Productos", c: "" },
            { v: criticals, l: "Críticos", c: "text-red-400" },
            { v: lows, l: "Bajos", c: "text-amber-400" },
            { v: `$${totalVal.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`, l: "Valor", c: "text-emerald-400" },
          ].map((s, i) => (
            <div key={i} className="rounded-lg border border-border bg-card/60 px-3 py-1.5 text-center">
              <p className={`text-base font-bold ${s.c}`}>{s.v}</p>
              <p className="text-[9px] uppercase text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre, categoría o ID..."
          className="w-full rounded-lg border border-border bg-card/60 py-2 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card/60">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                {(["id","name","category","stock","price","status"] as (keyof Item)[]).map(f => (
                  <th key={f} onClick={() => toggle(f)} className="cursor-pointer px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground">
                    <span className="flex items-center gap-1">{f === "id" ? "ID" : f === "name" ? "Producto" : f === "category" ? "Categoría" : f === "stock" ? "Stock" : f === "price" ? "Precio" : "Estado"}<ArrowUpDown size={10} className="opacity-30"/></span>
                  </th>
                ))}
                <th className="px-3 py-2 text-left text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Nivel</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it, idx) => (
                <motion.tr key={it.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * .04 }}
                  className="border-b border-border/50 hover:bg-muted/5 transition-colors">
                  <td className="px-3 py-2 font-mono text-[10px] text-muted-foreground">{it.id}</td>
                  <td className="px-3 py-2"><div className="flex items-center gap-2"><div className="flex size-6 items-center justify-center rounded bg-indigo-500/10"><Package size={12} className="text-indigo-400"/></div><span className="font-medium">{it.name}</span></div></td>
                  <td className="px-3 py-2 text-muted-foreground">{it.category}</td>
                  <td className="px-3 py-2 font-semibold">{it.stock}</td>
                  <td className="px-3 py-2 text-muted-foreground">${it.price.toFixed(2)}</td>
                  <td className="px-3 py-2"><Badge status={it.status}/></td>
                  <td className="w-28 px-3 py-2"><StockBar stock={it.stock} minStock={it.minStock}/></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
