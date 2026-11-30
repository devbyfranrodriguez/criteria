# BACKLOG — CriterIA

Este archivo recoge las ideas, mejoras y decisiones pendientes del proyecto.
Las ideas se etiquetan según la fase en la que deberían implementarse.

---

## ✅ V1 — Pública (Portfolio)

- [ ] **Nombre definitivo:** CriterIA
- [ ] **Repo público en GitHub** con estructura de carpetas definida en README.md
- [ ] **Script `fetch-models.js`** que fusione OpenCode + models.dev y genere `public/models.json`
- [ ] **Subconjunto curado de 10-15 modelos** en el JSON (incluyendo gratuitos como DeepSeek en NVIDIA NIM)
- [ ] **Interfaz de recomendación** (React + Vite + Tailwind + Shadcn):
  - [ ] Paso 1: Tipo de tarea (Desarrollo, Redacción, Análisis, Automatización/Atención al cliente)
  - [ ] Paso 2: Prioridad (Máxima calidad / Mejor relación calidad-precio / Coste mínimo o gratuito)
  - [ ] Paso 3: Nivel (Básico / Profesional)
- [ ] **Motor de recomendación determinista** (`recommendation-engine.js`) con la lógica de puntuación descrita en README
- [ ] **Tarjetas de resultado** con: nombre, proveedor, badge de coste, fortalezas clave, enlace a documentación
- [ ] **PWA instalable** con Vite PWA Plugin
- [ ] **Footer con créditos:** "Desarrollado por Fran Rodríguez con asistencia de IA (DeepSeek). Código bajo licencia MIT."
- [ ] **Deploy en GitHub Pages**
- [ ] **README.md v0.3** (ya redactado)

---

## 🔶 V1.5 — Mejoras opcionales para la pública

- [ ] **Integración con ClickUp** (vía MCP o API) para volcar ideas automáticamente al backlog
- [ ] **Generación automática de `models.json`** con GitHub Actions (programado semanalmente)
- [ ] **Añadir más modelos gratuitos** validados (NVIDIA NIM, etc.) con metadatos manuales si la API no los cubre
- [ ] **Licencia MIT** formalizada en archivo `LICENSE`
- [ ] **Archivo `CREDITS.md`** con menciones detalladas

---

## 🔒 V2 — Privada (Producto)

- [ ] **Repo privado en GitHub**
- [ ] **Deploy en Vercel** (o similar) con dominio propio
- [ ] **Base de datos real** (Supabase/Neon) para catálogo de modelos y precios actualizados
- [ ] **Recomendador asistido por IA:** consulta en lenguaje natural usando un modelo barato (DeepSeek Flash, Gemini Flash) vía API
- [ ] **Backend serverless** para ocultar claves de API
- [ ] **Autenticación de usuarios**
- [ ] **Planes de pago** y métricas de uso
- [ ] **Panel de administración** para gestionar modelos y reglas
- [ ] **Benchmarks propios** o integración con fuentes de terceros

---

## 💡 Ideas futuras / Sin fase asignada

- [ ] Integración con más proveedores de modelos gratuitos o de bajo coste
- [ ] Modo "comparador" lado a lado de 2-3 modelos
- [ ] Historial de recomendaciones del usuario (localStorage en V1, BD en V2)
- [ ] Exportar recomendación como PDF o texto compartible
- [ ] Versión en inglés de la interfaz (para portfolio internacional)