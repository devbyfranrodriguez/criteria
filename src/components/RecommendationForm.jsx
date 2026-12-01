import { useState } from 'react'
import { Button } from '@/components/ui/button'

const TASK_OPTIONS = [
  { value: 'coding', label: 'Desarrollo' },
  { value: 'writing', label: 'Redacción' },
  { value: 'analysis', label: 'Análisis' },
  { value: 'automation', label: 'Automatización / Atención al cliente' },
]

const PRIORITY_OPTIONS = [
  { value: 'quality', label: 'Máxima calidad' },
  { value: 'balanced', label: 'Mejor relación calidad-precio' },
  { value: 'cost', label: 'Coste mínimo o gratuito' },
]

const LEVEL_OPTIONS = [
  { value: 'basic', label: 'Básico' },
  { value: 'pro', label: 'Profesional' },
]

function OptionGroup({ title, step, options, value, onChange }) {
  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-semibold">
        {step}. {title}
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={
              'rounded-lg border px-4 py-3 text-left text-sm transition ' +
              (value === opt.value
                ? 'border-primary bg-primary text-primary-foreground'
                : 'hover:bg-accent hover:text-accent-foreground')
            }
          >
            {opt.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function RecommendationForm({ onSubmit }) {
  const [task, setTask] = useState('')
  const [priority, setPriority] = useState('')
  const [level, setLevel] = useState('')

  const isComplete = task && priority && level

  function handleSubmit(e) {
    e.preventDefault()
    if (!isComplete) return
    onSubmit?.({ task, priority, level })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <OptionGroup
        step="1"
        title="¿Qué tipo de tarea quieres resolver?"
        options={TASK_OPTIONS}
        value={task}
        onChange={setTask}
      />
      <OptionGroup
        step="2"
        title="¿Qué prioridad tienes?"
        options={PRIORITY_OPTIONS}
        value={priority}
        onChange={setPriority}
      />
      <OptionGroup
        step="3"
        title="¿Cuál es tu nivel técnico?"
        options={LEVEL_OPTIONS}
        value={level}
        onChange={setLevel}
      />

      <Button type="submit" disabled={!isComplete} className="w-full sm:w-auto">
        Recomendar modelo
      </Button>
    </form>
  )
}