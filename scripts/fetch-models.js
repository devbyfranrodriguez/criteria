import fs from 'fs/promises';

async function buildModelsJson() {
  console.log('1. Obteniendo catálogo público de OpenCode...');
  const modelsRes = await fetch('https://opencode.ai/inference/v1/models');
  const modelsData = await modelsRes.json();

  console.log('2. Obteniendo metadatos de models.dev...');
  const metaRes = await fetch('https://models.dev/api.json');
  const metaData = await metaRes.json();

  // --- LOG DE DIAGNÓSTICO (para que veas qué hay) ---
  const providerKeys = Object.keys(metaData);
  console.log('   Proveedores encontrados en models.dev:', providerKeys.length);
  console.log('   Primeros 10:', providerKeys.slice(0, 10).join(', '));
  // --------------------------------------------------

  // Construimos un índice plano: { "model-id": { ...datos... } }
  // Recorremos todos los proveedores y sus modelos.
  const metaIndex = {};
  for (const providerId of providerKeys) {
    const provider = metaData[providerId];
    if (provider && provider.models) {
      for (const [modelId, modelMeta] of Object.entries(provider.models)) {
        // Si el modelo ya existe, lo dejamos (o podríamos priorizar uno).
        // Por ahora, el primero que encontremos nos sirve.
        if (!metaIndex[modelId]) {
          metaIndex[modelId] = modelMeta;
        }
      }
    }
  }
  console.log('   Índice plano creado con', Object.keys(metaIndex).length, 'modelos únicos.');

  // Enriquecemos los modelos de OpenCode
  const enrichedModels = modelsData.data.map(model => {
    const meta = metaIndex[model.id] || {};
    return {
      id: model.id,
      name: meta.name || model.id, // Si models.dev no lo tiene, usamos el id
      provider: model.owned_by || 'unknown',
      description: meta.description || '', // Nota: models.dev no siempre tiene descripción, pero probamos
      context_window: meta.limit?.context || null,
      max_output_tokens: meta.limit?.output || null,
      cost_per_1m_input: meta.cost?.input ?? null,
      cost_per_1m_output: meta.cost?.output ?? null,
      reasoning: meta.reasoning || false,
      modalities: meta.modalities || {},
    };
  });

  // Añadimos los gratuitos manuales (ejemplo)
  enrichedModels.push({
    id: 'deepseek-v4-flash-nvidia',
    name: 'DeepSeek V4.1 Flash (NVIDIA NIM)',
    provider: 'nvidia',
    description: 'Modelo gratuito para prototipado y atención al cliente. Límite 40 RPM.',
    context_window: 128000,
    max_output_tokens: null,
    cost_per_1m_input: 0,
    cost_per_1m_output: 0,
    reasoning: false,
    modalities: { input: ['text'], output: ['text'] },
    tags: ['free', 'customer-service', 'automation'],
  });

  await fs.writeFile(
    './public/models.json',
    JSON.stringify(enrichedModels, null, 2)
  );
  console.log(`✅ models.json generado con ${enrichedModels.length} modelos.`);
  console.log('   Revisa public/models.json para ver si los precios ya no son null.');
}

buildModelsJson().catch(err => {
  console.error('❌ Error en el script:', err);
  if (err.cause) console.error('   Causa:', err.cause);
});