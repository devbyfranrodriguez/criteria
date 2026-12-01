import { useState } from 'react'
import RecommendationForm from '@/components/RecommendationForm'
import ModelCard from '@/components/ModelCard'
import { useModels } from '@/hooks/useModels'
import { recommend } from '@/lib/recommendation-engine'

function App() {
  const { models, loading, error } = useModels()
  const [results, setResults] = useState(null)

  function handleSubmit(criteria) {
    if (!models.length) return
    setResults(recommend(models, criteria, 3))
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Cabecera */}
      <header className="border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Logo de CriterIA" className="h-10 w-auto" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">CriterIA</h1>
            <p className="text-sm text-muted-foreground">
              Encuentra el modelo de IA adecuado para tu tarea, tu presupuesto y tu nivel.
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 space-y-8">
        <section className="rounded-xl border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Formulario de recomendación</h2>
          <RecommendationForm onSubmit={handleSubmit} />
          {loading && <p className="text-sm text-muted-foreground">Cargando modelos…</p>}
          {error && <p className="text-sm text-rose-600">Error al cargar modelos: {error.message}</p>}
        </section>

        {results && (
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Resultados</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((m) => (
                <ModelCard key={m.id} model={m} />
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t">
        <div className="max-w-5xl mx-auto px-4 py-4 text-xs text-muted-foreground">
          Desarrollado por Fran Rodríguez con asistencia de IA (DeepSeek). Código bajo licencia MIT.
        </div>
      </footer>
    </div>
  )
}

export default App