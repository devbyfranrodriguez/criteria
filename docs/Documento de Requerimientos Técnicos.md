## 📄 Documento de Requerimientos Técnicos: `AI Model Advisor`

**Versión:** 0.1 (Borrador para validación)
**Estado:** En revisión
**Autor:** [Tu Nombre] & DeepSeek

### 1. Resumen del Proyecto

`AI Model Advisor` es una aplicación web progresiva (PWA) diseñada para ayudar a desarrolladores y profesionales con recursos limitados a seleccionar el modelo de inteligencia artificial más adecuado para una tarea específica, equilibrando criterios de **capacidad, coste y especialización**.

El problema central es la **parálisis por análisis**: la abrumadora cantidad de modelos (con nombres, precios y capacidades cambiantes) hace que un usuario sin un presupuesto elevado no sepa por dónde empezar.

La solución es una herramienta que, mediante una interfaz intuitiva, guía al usuario a través de una serie de preguntas (tipo de tarea, prioridad, presupuesto) para devolver una recomendación razonada y, en fases posteriores, asistida por IA.

### 2. Objetivos y Alcance

#### 2.1. Objetivo General

Proporcionar una guía clara y accionable para la selección de modelos de IA, empoderando a los desarrolladores para que tomen decisiones informadas que maximicen el valor de su limitado presupuesto.

#### 2.2. Objetivos Específicos (por Fase)

**Fase 1: Recomendador Determinista (V1 - MVP)**

- **Funcionalidad:** Una aplicación web instalable (PWA) que permita al usuario filtrar y recomendar modelos basándose en un conjunto predefinido de reglas y una base de datos local de modelos.
- **Entrada de Datos:** Un formulario con opciones predefinidas (ej. Tarea: `Desarrollo`, `Redacción`, `Análisis`; Presupuesto: `Bajo`, `Medio`, `Alto`).
- **Salida:** Una lista priorizada de 1 a 3 modelos recomendados, mostrando sus características clave (coste, fortalezas, contexto).
- **Fuente de Datos:** Un archivo `models.json` generado a partir de la API pública de OpenCode, complementado con datos de benchmarks y precios de otras fuentes.

**Fase 2: Recomendador Asistido por IA (V2 - Evolución)**

- **Funcionalidad:** Añadir un modo de "Consulta en Lenguaje Natural". El usuario describe su tarea en un cuadro de texto libre (ej. *"Necesito refactorizar un proyecto Java legacy y documentarlo, sin gastar mucho"*).
- **Mecanismo:** La aplicación envía esta consulta a un modelo **económico y rápido** (ej. `DeepSeek V4.1 Flash` o `Gemini Flash`) para que "entienda" la intención y devuelva una recomendación estructurada que la interfaz sepa interpretar.
- **Requisito:** Las claves de API deben gestionarse de forma segura (ej. mediante una función *serverless*).

#### 2.3. No Objetivos (Fuera del Alcance)

- No es un *benchmark* o ranking oficial de modelos.
- No es una herramienta para ejecutar modelos de IA localmente (aunque puede recomendar modelos locales).
- No se cubrirá la integración directa con las APIs de los modelos recomendados (el usuario deberá hacerlo por su cuenta).

### 3. Stack Tecnológico Propuesto

| Capa                       | Tecnología                    | Justificación                                                |
| :------------------------- | :---------------------------- | :----------------------------------------------------------- |
| **Frontend**               | **React + Vite**              | Ecosistema maduro, rápido y con gran comunidad. Ideal para una interfaz interactiva. |
| **Estilos**                | **Tailwind CSS + Shadcn UI**  | Permite crear una interfaz "chula" y profesional de forma rápida y consistente. |
| **PWA**                    | **Vite PWA Plugin**           | Convierte la web en una aplicación instalable en móvil y escritorio con mínima configuración. |
| **Datos (V1)**             | **Archivo `models.json`**     | Simple, sin dependencias, fácil de versionar con Git y de actualizar. |
| **Datos (V1.5+)**          | **SQLite WASM (`wa-sqlite`)** | Si el volumen de datos o la lógica de consulta crecen, permite tener una base de datos SQL real en el navegador (persistida en IndexedDB), con un rendimiento excelente. |
| **Obtención de Datos**     | **API de OpenCode**           | Es la fuente más limpia y estable. Un script en Node.js consultará el endpoint y generará el `models.json`. |
| **Scraping (Alternativa)** | **Node.js + Cheerio**         | Solo si la API no cubre alguna necesidad específica. Cheerio es ligero y rápido para parsear HTML. |

### 4. Modelo de Datos (Estructura del `models.json`)

Cada objeto en el array representará un modelo. Los campos se basan en la respuesta de la API de OpenCodey en la matriz de capacidades.

json

```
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



*Los valores de `capabilities` y `tier` se mapearían a partir de la matriz de la fuente.*

### 5. Lógica de Recomendación (Fase 1)

1. **Entrada del Usuario:**
   - `taskType`: `coding` | `writing` | `analysis` | `multimodal`
   - `priority`: `max_quality` | `best_value` | `lowest_cost`
   - `level`: `basic` | `professional`
2. **Algoritmo de Puntuación (Ejemplo simplificado):**
   - Se asigna una puntuación base a cada modelo según su `tier`.
   - Se aplican "bonificaciones" o "penalizaciones" según la `taskType` (ej. `+2` si el tag coincide con la tarea).
   - Se aplica un peso extra según la `priority`:
     - `max_quality`: Se prioriza el `tier` y `capabilities`.
     - `best_value`: Se calcula una relación calidad/precio (ej. `tier_score / cost_per_1m_input`).
     - `lowest_cost`: Se ordena principalmente por `cost_per_1m_input`.
   - Se filtra por `level` si es `basic` (ocultando modelos `tier3-best` excesivamente caros).
3. **Salida:** Los 3 modelos con mayor puntuación.

### 6. Estructura de Carpetas Propuesta

text

```
ai-model-advisor/
├── .github/
│   └── workflows/          # (Opcional) CI/CD para despliegue
├── public/
│   └── models.json         # Nuestra "base de datos" de modelos
├── scripts/
│   └── fetch-models.js     # Script Node.js para generar models.json desde la API
├── src/
│   ├── components/
│   │   ├── ui/             # Componentes de Shadcn
│   │   ├── RecommendationForm.jsx
│   │   └── ModelCard.jsx
│   ├── lib/
│   │   ├── recommendation-engine.js # Lógica de puntuación
│   │   └── utils.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```



### 7. Próximos Pasos (para validar entre ambos)

1. **Validación de la API:** ¿Quieres que preparemos un script rápido en Node.js para consultar `https://opencode.ai/inference/v1/models` y veamos la estructura exacta de los datos que devuelve? Así confirmamos que es suficiente para nuestra Fase 1.
2. **Creación del Repositorio:** Si te parece bien la estructura, creamos el repositorio en GitHub, inicializamos el proyecto con Vite + React + Tailwind, y hacemos el primer commit con este `README.md` y la estructura de carpetas.
3. **Priorización:** ¿Empezamos por el script de datos o por la interfaz de usuario estática (el formulario) para tener algo visual cuanto antes?

Dime qué te parece el documento y cuál de los próximos pasos te apetece atacar primero.