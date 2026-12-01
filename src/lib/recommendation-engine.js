// Motor de recomendación determinista de CriterIA.
// Puntúa modelos según tarea, prioridad y nivel del usuario.

const TASK_WEIGHTS = {
  coding:     { reasoning: 2, longContext: 1, cost: 1 },
  writing:    { reasoning: 1, longContext: 1, cost: 2 },
  analysis:   { reasoning: 3, longContext: 2, cost: 1 },
  automation: { reasoning: 1, longContext: 1, cost: 3 },
}

const PRIORITY_WEIGHTS = {
  quality:  { quality: 3, cost: 0 },
  balanced: { quality: 1.5, cost: 1.5 },
  cost:     { quality: 0, cost: 3 },
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

// Coste normalizado 0..1 (0 = gratis, 1 = caro). null → tratado como gratis.
function costScore(model) {
  const input = model.cost_per_1m_input ?? 0
  const output = model.cost_per_1m_output ?? 0
  const avg = (input + output) / 2
  // Escala: 0 → 1.0, 10 USD/M tokens → 0.0
  return clamp(1 - avg / 10, 0, 1)
}

function qualityScore(model) {
  let q = 0
  if (model.reasoning) q += 0.5
  if (model.context_window >= 200000) q += 0.3
  else if (model.context_window >= 100000) q += 0.15
  if ((model.description || '').length > 80) q += 0.1
  return clamp(q, 0, 1)
}

export function scoreModel(model, { task, priority, level }) {
  const taskW = TASK_WEIGHTS[task] || TASK_WEIGHTS.coding
  const prioW = PRIORITY_WEIGHTS[priority] || PRIORITY_WEIGHTS.balanced

  const cost = costScore(model)
  const quality = qualityScore(model)

  let score = 0
  score += quality * (taskW.reasoning * 0.5 + prioW.quality)
  score += cost * (taskW.cost * 0.5 + prioW.cost)
  if (model.reasoning) score += taskW.reasoning * 0.2
  if (level === 'basic' && cost >= 0.9) score += 0.5
  if (level === 'pro' && quality >= 0.7) score += 0.3

  return score
}

export function recommend(models, criteria, limit = 3) {
  return [...models]
    .map((m) => ({ model: m, score: scoreModel(m, criteria) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ model, score }) => ({ ...model, _score: score }))
}