# 🧪 INSTRUCCIONES PARA EL EQUIPO — Liquid UI

## ¿Qué es Liquid UI?

Liquid UI es una **Interfaz Generativa (GenUI)** integrada al Starter Kit del hackathon. El agente de CopilotKit puede renderizar componentes dinámicamente usando el protocolo **A2UI** — el agente decide qué mostrar y cuándo.

---

## ⚡ Inicio Rápido

```bash
# 1. Entrar al proyecto
cd Generative-UI-Global-Hackathon-Starter-Kit-main

# 2. Instalar dependencias (ya hecho si seguiste el setup)
npm install

# 3. Arrancar el frontend + BFF
npm run dev:ui    # → http://localhost:3010
npm run dev:bff   # → http://localhost:4000
```

Abre tu navegador en: **`http://localhost:3010/liquid`**

---

## 💬 Cómo Usar desde el Chat de CopilotKit

El sidebar de CopilotKit aparece a la derecha. Prueba estos comandos:

| Mensaje en el chat | Qué hace |
|---|---|
| "Muéstrame el clima" | Renderiza el WeatherChart en el canvas |
| "Ver inventario" | Renderiza la tabla de inventario |
| "Abre las acciones" | Renderiza el panel de acciones rápidas |
| "Analiza el inventario" | El agente analiza los datos y da recomendaciones |
| "Volver al dashboard" | Renderiza la vista principal |

### Renderers Inline (dentro del chat)

El agente también puede renderizar componentes **dentro del chat** como respuesta visual:

- `renderWeatherInline` — Gráfica de clima compacta
- `renderInventoryInline` — Tabla de inventario compacta
- `renderActionsInline` — Panel de acciones compacto

---

## 📁 Estructura de Archivos

```
apps/frontend/src/
├── app/liquid/
│   └── page.tsx              ← Ruta principal de Liquid UI (CopilotKit + A2UI)
├── components/liquid/
│   ├── index.ts              ← Barrel exports
│   ├── LiquidContainer.tsx   ← Switcher dinámico (A2UI)
│   ├── WeatherChart.tsx      ← Gráficas de clima (Recharts)
│   ├── InventoryTable.tsx    ← Tabla con búsqueda/sort
│   ├── ActionPanel.tsx       ← Botones animados
│   └── mockData.json         ← Datos offline (Plan B)
```

---

## 🔧 Cómo Agregar un Nuevo Componente

1. **Crear el componente** en `apps/frontend/src/components/liquid/NuevoComponente.tsx`
2. **Exportar** desde `index.ts`
3. **Agregar al LiquidContainer:** en el archivo `LiquidContainer.tsx`, añadir la nueva vista al tipo `LiquidView` y al switch de renderizado
4. **Registrar el tool** en `app/liquid/page.tsx` usando `useFrontendTool`
5. **Documentar** en `.agent/skills/liquid-ui.md` para que el agente sepa usarlo

---

## 🏷️ Path Alias

```typescript
// En cualquier archivo del frontend puedes importar así:
import { LiquidContainer, WeatherChart } from "@liquid/index";

// O con el alias @/ estándar:
import { LiquidContainer } from "@/components/liquid";
```

---

## 📡 Conexión MCP (Datos en Vivo)

Por defecto usa `mockData.json` (Plan B offline). Para conectar datos reales:

1. Configura tu servidor MCP en `mcp_config.json`
2. Modifica el `handler` de `renderLiquidComponent` en `page.tsx` para hacer fetch al MCP
3. Pasa los datos al componente via el prop `data`

---

## ⚠️ Notas Importantes

- **Docker NO es necesario** para correr Liquid UI — solo necesitas `dev:ui` + `dev:bff`
- **API Key de Gemini** requerida en `.env` para que el chat funcione: `GEMINI_API_KEY=tu-clave`
- **El modo offline funciona al 100%** — la app renderiza correctamente sin internet
- **framer-motion** se usa para las animaciones (ya instalada como `motion`)
- **lucide-react** para iconos (ya incluida en el starter kit)
- **recharts** para gráficas (ya incluida en el starter kit)

---

## 🚀 Organización del Equipo (4 Integrantes)

El proyecto **Liquid Business UI** se basa en la idea de una interfaz que deja de ser un tablero estático para convertirse en un organismo vivo. Para ejecutar esto eficientemente en el hackatón, el trabajo se divide en 4 roles clave:

### 1. Frontend & UX Engineer ("El Escultor")
**Objetivo:** Crear los componentes visuales que el agente va a renderizar y asegurar la fluidez de las animaciones.
- Construir los componentes base en `components/liquid/` (ej. `WeatherChart`, `InventoryTable`, `ActionPanel`).
- Implementar **Framer Motion** para que la transición entre componentes se sienta como si la interfaz "se derritiera" y se reformara suavemente.
- Asegurar que el diseño sea espectacular y "Premium" (usar Tailwind, paletas armoniosas, glassmorphism, micro-interacciones).

### 2. AI & CopilotKit Engineer ("El Cerebro")
**Objetivo:** Configurar la inteligencia del agente y la conexión con la interfaz generativa (GenUI).
- Implementar los hooks de CopilotKit (como `useCopilotAction` o herramientas frontend).
- Diseñar los **System Prompts** para que el agente entienda exactamente cuándo debe mutar la interfaz basado en la intención del usuario.
- Controlar el motor del `LiquidContainer` para gestionar el estado dinámico (A2UI).

### 3. Backend & MCP Developer ("El Conector")
**Objetivo:** Proveer herramientas y datos para que la inteligencia artificial pueda consultar información real antes de renderizar la UI.
- Desarrollar o configurar servidores **MCP (Model Context Protocol)** para darle herramientas al agente (ej. consultar inventarios reales, APIs de clima o bases de datos).
- Escribir las definiciones de las herramientas en el backend para que el LLM pueda usarlas.
- Coordinar el archivo `mcp_config.json` y unificar los entornos locales.

### 4. Product & Demo Lead ("El Narrador")
**Objetivo:** Construir el caso de uso invencible y asegurar que la presentación deslumbre a los jueces.
- Diseñar el **"Golden Path"** (el flujo narrativo exacto que se usará durante la demo en vivo).
- Preparar un set de datos realista (`mockData.json`) como Plan B o Plan de Vuelo principal.
- Documentar el impacto del proyecto, coordinar las pruebas de extremo a extremo y asegurar que la premisa "una app sin menús fijos" se entienda a la perfección.
