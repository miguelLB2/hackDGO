# Liquid UI — Agent Skill

## Overview

Liquid UI is a Generative UI surface that lets the agent dynamically render
interactive components (weather charts, inventory tables, action panels)
based on user intent. It follows the A2UI (Agent-to-UI) pattern.

## Available Frontend Tools

When the user is on `/liquid`, these frontend tools are registered:

### `renderLiquidComponent`
Switches the main canvas to a specific Liquid UI component.

**Parameters:**
- `componentName` (required): `"weather"` | `"inventory"` | `"actions"` | `"dashboard"`
- `message` (optional): Agent message to display above the content

**Example usage:**
- User: "Show me the weather" → call `renderLiquidComponent({ componentName: "weather", message: "Here's the Durango forecast" })`
- User: "Open inventory" → call `renderLiquidComponent({ componentName: "inventory" })`

### `renderWeatherInline`
Renders a compact weather chart inline in the chat. No parameters.

### `renderInventoryInline`
Renders the inventory table inline in the chat. No parameters.

### `renderActionsInline`
Renders the action panel inline in the chat. No parameters.

### `analyzeInventory`
Analyzes mock inventory data and returns structured insights.
Returns: `{ totalItems, criticalItems[], lowItems[], totalValue, recommendation }`

## Data Sources

- **Offline (default):** Mock data in `apps/frontend/src/components/liquid/mockData.json`
  - Weather: 7-day forecast for Durango, MX
  - Inventory: 8 items with stock levels and prices
  - Actions: 6 AI-powered quick actions
- **Online (MCP):** When connected to an MCP server, replace mock data with live feeds

## Component Architecture

```
LiquidContainer (A2UI Switcher)
├── DashboardView (landing cards)
├── WeatherChart (Recharts: area + bar charts)
├── InventoryTable (sortable, searchable table)
└── ActionPanel (animated action cards)
```

## Agent Guidelines

1. **When the user asks about weather:** call `renderLiquidComponent({ componentName: "weather" })` or `renderWeatherInline` for inline display
2. **When the user asks about inventory/stock:** call `renderLiquidComponent({ componentName: "inventory" })` or `analyzeInventory` for analysis
3. **When the user asks about actions/tasks:** call `renderLiquidComponent({ componentName: "actions" })`
4. **For general exploration:** render the dashboard
5. **Always include a `message` parameter** when switching views to explain what's being shown
