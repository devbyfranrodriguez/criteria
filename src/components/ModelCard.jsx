function formatCost(value) {
  if (value === null || value === undefined) return 'N/D'
  if (value === 0) return 'Gratis'
  return `$${value.toFixed(2)}/M`
}

function Badge({ children, tone = 'default' }) {
  const tones = {
    default: 'bg-muted text-muted-foreground',
    free: 'bg-emerald-600 text-white',
    cheap: 'bg-amber-500 text-white',
    premium: 'bg-rose-600 text-white',
  }
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  )
}

export default function ModelCard({ model }) {
  const avgCost = ((model.cost_per_1m_input ?? 0) + (model.cost_per_1m_output ?? 0)) / 2
  const tone = avgCost === 0 ? 'free' : avgCost <= 1 ? 'cheap' : 'premium'

  return (
    <article className="rounded-xl border p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{model.name}</h3>
          <p className="text-xs text-muted-foreground">{model.provider}</p>
        </div>
        <Badge tone={tone}>
          {avgCost === 0 ? 'Gratis' : `$${avgCost.toFixed(2)}/M`}
        </Badge>
      </div>

      {model.description && (
        <p className="text-sm text-muted-foreground">{model.description}</p>
      )}

      <dl className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <dt className="text-muted-foreground">Entrada</dt>
          <dd className="font-medium">{formatCost(model.cost_per_1m_input)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Salida</dt>
          <dd className="font-medium">{formatCost(model.cost_per_1m_output)}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Contexto</dt>
          <dd className="font-medium">
            {model.context_window ? `${(model.context_window / 1000).toFixed(0)}k` : 'N/D'}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Razonamiento</dt>
          <dd className="font-medium">{model.reasoning ? 'Sí' : 'No'}</dd>
        </div>
      </dl>

      <a
        href={`https://models.dev?search=${encodeURIComponent(model.id)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs font-medium text-primary hover:underline"
      >
        Ver documentación →
      </a>
    </article>
  )
}