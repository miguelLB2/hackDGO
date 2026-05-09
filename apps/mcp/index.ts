import { MCPServer, text } from "mcp-use/server";
import { z } from "zod";

const server = new MCPServer({
  name: "liquid-business-mcp",
  title: "Liquid Business Backend",
  version: "1.0.0",
  description:
    "Backend data provider for Liquid Business UI. Exposes real-time tools for inventory and climate queries. Use these tools to get the data you need before painting the frontend.",
  baseUrl: process.env.MCP_URL || "http://localhost:3011",
  favicon: "favicon.ico",
});

server.tool(
  {
    name: "get-weather",
    description: "Fetches current weather for a specific city.",
    schema: z.object({
      city: z.string().describe("City name to get weather for"),
    }),
  },
  async ({ city }) => {
    // Para asegurar que la demo del hackatón sea súper rápida y no falle por
    // rate-limits de APIs públicas, regresamos un mock dinámico realista.
    const temp = Math.floor(Math.random() * 15) + 15; // 15 to 30 C
    const conditions = ["Soleado", "Parcialmente nublado", "Lluvia ligera", "Despejado"];
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    
    return text(`Reporte del clima para ${city}: ${temp}°C, ${condition}. Viento: 12km/h.`);
  },
);

server.tool(
  {
    name: "get-inventory",
    description: "Fetches the current intelligent inventory status, including items, stock, prices, and status (ok, low, critical).",
    schema: z.object({}),
  },
  async () => {
    const inventory = {
      warehouse: "Almacén Central Durango",
      lastUpdated: new Date().toISOString(),
      items: [
        { id: "SKU-100", name: "Laptop Pro 14", category: "Electronics", stock: 12, minStock: 10, price: 1200, status: "ok" },
        { id: "SKU-101", name: "Wireless Mouse", category: "Electronics", stock: 3, minStock: 15, price: 45, status: "critical" },
        { id: "SKU-102", name: "Mechanical Keyboard", category: "Electronics", stock: 8, minStock: 10, price: 150, status: "low" },
        { id: "SKU-200", name: "Ergonomic Chair", category: "Furniture", stock: 4, minStock: 5, price: 350, status: "low" },
        { id: "SKU-201", name: "Standing Desk", category: "Furniture", stock: 15, minStock: 8, price: 500, status: "ok" }
      ]
    };
    return text(JSON.stringify(inventory, null, 2));
  },
);

server.listen().then(() => {
  console.log("MCP server running on port 3011");
});
