# Documentación Técnica — CriterIA

**Versión:** 0.1.0
**Estado:** En desarrollo (Fase 1 — V1 Pública)
**Autor:** Fran Rodríguez
**Asistencia IA:** DeepSeek
**Licencia:** MIT

---

## 1. Resumen del Proyecto

CriterIA es una aplicación web progresiva (PWA) que ayuda a desarrolladores y profesionales con recursos limitados a elegir el modelo de inteligencia artificial más adecuado para cada tarea, equilibrando capacidad, coste y especialización.

El problema central es la **parálisis por análisis**: la abrumadora cantidad de modelos (nombres, precios y capacidades cambiantes) hace que quien no tiene un presupuesto elevado no sepa por dónde empezar. CriterIA guía al usuario con una interfaz clara para devolver una recomendación razonada y accionable.

**Público objetivo:**
- Desarrolladores que integran IA en sus proyectos (automatizaciones, atención al cliente, generación de documentos).
- Profesionales autónomos y pequeños negocios que necesitan IA sin un presupuesto elevado.
- Cualquier persona que quiera comparar modelos sin perderse en webs especializadas.

---

## 2. Objetivos y Alcance

### 2.1 Objetivo general

Proporcionar una guía clara y accionable para la selección de modelos de IA, empoderando tanto a desarrolladores como a profesionales autónomos y pequeños negocios para que integren IA en sus flujos de trabajo tomando decisiones informadas que maximicen el valor de su presupuesto, incluyendo opciones de coste cero.

### 2.2 Objetivos específicos por fase

**Fase 1 — V1 Pública (Portfolio)**
- PWA instalable con React + Vite + Tailwind + Shadcn UI.
- Recomendador determinista basado en reglas y un `models.json` estático.
- Interfaz de tres pasos: tipo de tarea, prioridad, nivel técnico.
- Salida: 1-3 tarjetas de modelo con coste, fortalezas y enlace a documentación.
- Deploy en GitHub Pages.
- Footer con créditos y enlace al portfolio.

**Fase 2 — V2 Privada (Producto)**
- Repo privado y deploy en Vercel con dominio propio.
- Base de datos real (Supabase/Neon) para catálogo de modelos y precios actualizados.
- Recomendador asistido por IA: consulta en lenguaje natural usando un modelo barato (DeepSeek Flash, Gemini Flash) vía API.
- Backend serverless para ocultar claves de API.
- Autenticación, planes de pago, panel de administración y métricas de uso.

### 2.3 No objetivos (fuera del alcance)

- No es un benchmark o ranking oficial de modelos.
- No ejecuta modelos de IA localmente (aunque puede recomendar modelos locales).
- No integra directamente las APIs de los modelos recomendados (el usuario lo hace por su cuenta).

---

## 3. Stack Tecnológico

| Capa               | Tecnología                                                   | Justificación                                                |
| :----------------- | :----------------------------------------------------------- | :----------------------------------------------------------- |
| Frontend           | React + Vite                                                 | Ecosistema maduro, rápido y con gran comunidad.              |
| Estilos            | Tailwind CSS + Shadcn UI                                     | Interfaz profesional de forma rápida y consistente.          |
| PWA                | Vite PWA Plugin                                              | Convierte la web en aplicación instalable en móvil y escritorio. |
| Datos (V1)         | Archivo `models.json`                                        | Simple, sin dependencias, fácil de versionar con Git.        |
| Datos (V1.5+)      | SQLite WASM (`wa-sqlite`)                                    | Si el volumen de datos o la lógica de consulta crecen, permite una base de datos SQL real en el navegador. |
| Obtención de datos | API de OpenCode (`https://opencode.ai/inference/v1/models`) + models.dev (`https://models.dev/api.json`) | Fuente limpia y estable. Un script en Node.js fusiona ambos endpoints y genera el `models.json`. |
| Gestión de ideas   | ClickUp (MCP oficial) + `BACKLOG.md`                         | ClickUp para el día a día; `BACKLOG.md` como respaldo versionado en el repo. |
| Runtime            | Node.js 20+                                                  | Necesario para `fetch` nativo y ES modules.                  |

---

## 4. Requisitos Previos

Antes de instalar el proyecto, asegúrate de tener:

- **Node.js 20 o superior** — comprueba con `node --version`.
- **npm 10 o superior** — comprueba con `npm --version`.
- **Git** — comprueba con `git --version`.
- Una cuenta de **GitHub** con el repositorio `criteria` ya creado.

---

## 5. Instalación y Configuración

### 5.1 Clonar el repositorio

```bash
git clone https://github.com/devbyfranrodriguez/criteria.git
cd criteria