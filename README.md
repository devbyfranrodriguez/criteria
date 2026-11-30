# CriterIA

**CriterIA** es una aplicación web progresiva (PWA) que ayuda a desarrolladores y profesionales con recursos limitados a elegir el modelo de inteligencia artificial más adecuado para cada tarea, equilibrando capacidad, coste y especialización.

El problema es la **parálisis por análisis**: la abrumadora cantidad de modelos (nombres, precios y capacidades cambiantes) hace que quien no tiene un presupuesto elevado no sepa por dónde empezar. CriterIA guía al usuario con una interfaz clara para devolver una recomendación razonada y accionable.

---

## 🎯 Objetivo general

Proporcionar una guía clara y accionable para la selección de modelos de IA, **empoderando tanto a desarrolladores como a profesionales autónomos y pequeños negocios** para que integren IA en sus flujos de trabajo (automatizaciones, atención al cliente, generación de documentos) tomando decisiones informadas que **maximicen el valor de su presupuesto, incluyendo opciones de coste cero**.

---

## 🗺️ Estrategia de versiones

| | **V1 — Pública (Portfolio)** | **V2 — Privada (Producto)** |
| :--- | :--- | :--- |
| **Objetivo** | Demostrar criterio técnico y visión de producto. | Monetizar y ofrecer una herramienta "seria". |
| **Repo** | **Público en GitHub** (`criterIA`). | **Privado en GitHub**. |
| **Deploy** | **GitHub Pages** (gratis). | **Vercel** (plan gratuito o Pro). |
| **Datos** | `models.json` estático generado por script. | Base de datos real (Supabase/Neon) + actualizaciones programadas. |
| **Recomendación** | **Determinista** (reglas + filtros sobre el JSON). | **Asistida por IA** (consulta en lenguaje natural + API de modelo barato). |
| **Modelos incluidos** | Subconjunto curado (10-15 modelos representativos, incluyendo gratuitos). | Catálogo completo, con precios actualizados y *benchmarks* propios. |
| **Extras** | Footer con créditos, enlace al portfolio, código limpio y documentado. | Autenticación, planes de pago, panel de administración, métricas de uso. |

**Regla práctica:** si una idea **demuestra una habilidad técnica** → V1. Si **añade complejidad operativa** (base de datos gestionada, autenticación, pagos, IA en tiempo real) → V2. Las dudosas van al `BACKLOG.md` con etiqueta `V1.5` o `V2`.

---

## 🛠️ Stack tecnológico

| Capa | Tecnología | Justificación |
| :--- | :--- | :--- |
| **Frontend** | **React + Vite** | Ecosistema maduro, rápido y con gran comunidad. |
| **Estilos** | **Tailwind CSS + Shadcn UI** | Interfaz "chula" y profesional de forma rápida y consistente. |
| **PWA** | **Vite PWA Plugin** | Convierte la web en aplicación instalable en móvil y escritorio. |
| **Datos (V1)** | **Archivo `models.json`** | Simple, sin dependencias, fácil de versionar con Git. |
| **Datos (V1.5+)** | **SQLite WASM (`wa-sqlite`)** | Si el volumen de datos o la lógica de consulta crecen, permite una base de datos SQL real en el navegador. |
| **Obtención de datos** | **API de OpenCode** (`https://opencode.ai/inference/v1/models`) + **models.dev** (`https://models.dev/api.json`) | Fuente limpia y estable. Un script en Node.js fusiona ambos endpoints y genera el `models.json`. |
| **Gestión de ideas** | **ClickUp (MCP oficial)** + **`BACKLOG.md`** | ClickUp para el día a día; `BACKLOG.md` como respaldo versionado en el repo. |

---

## 📊 Modelo de datos (`models.json`)

Cada objeto del array representa un modelo. Los campos se basan en la respuesta de la API de OpenCode y en los metadatos de `models.dev`.

```json
[
  {
    "id": "claude-sonnet-5-5",
    "name": "Claude Sonnet 5.5",
    "provider": "anthropic",
    "description": "Fast Claude model for everyday coding, agents, and knowledge work.",
    "context_window": 1000000,
    "max_output_tokens": 128000,
    "cost_per_1m_input": 2.00,
    "cost_per_1m_output": 10.00,
    "capabilities": {
      "coding": "excellent",
      "reasoning": "excellent",
      "tool_use": "excellent",
      "long_context": true
    },
    "tier": "tier3-best",
    "tags": ["coding", "agents", "general-purpose"]
  },
  {
    "id": "deepseek-v4-flash",
    "name": "DeepSeek V4.1 Flash",
    "provider": "deepseek",
    "description": "Frontier-adjacent reasoning at low cost.",
    "context_window": 128000,
    "max_output_tokens": 16000,
    "cost_per_1m_input": 0.30,
    "cost_per_1m_output": 1.20,
    "capabilities": {
      "coding": "excellent",
      "reasoning": "good",
      "tool_use": "good",
      "long_context": true
    },
    "tier": "tier2-good",
    "tags": ["coding", "budget", "reasoning"]
  }
]
```

- ## 📚 Documentación

  - [Documentación técnica](./docs/DOCUMENTACION-TECNICA.md)
  - [Backlog del proyecto](./BACKLOG.md)