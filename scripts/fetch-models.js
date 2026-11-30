// scripts/fetch-models.js
import fs from 'fs/promises';

async function buildModelsJson() {
  console.log('Obteniendo catálogo público de OpenCode...');
  const modelsRes = await fetch('https://opencode.ai/inference/v1/models');
  const modelsData = await modelsRes.json();

  console.log('Obteniendo metadatos y precios de models.dev...');
  const metaRes = await fetch('https://models.dev/api.json');
  console.log(Object.keys(metaData.providers || {}));
  const metaData = await metaRes.json();
  const opencodeMeta = metaData.providers?.opencode?.models || {};

  const enrichedModels = modelsData.data.map(model => {
    const meta = opencodeMeta[model.id] || {};
    return {
      id: model.id,
      name: meta.name || model.id,
      provider: model.owned_by,
      description: meta.description || '',
      context_window: meta.limit?.context || null,
      max_output_tokens: meta.limit?.output || null,
      cost_per_1m_input: meta.cost?.input ?? null, // null = desconocido o gratis
      cost_per_1m_output: meta.cost?.output ?? null,
      reasoning: meta.reasoning || false,
      modalities: meta.modalities || {},
    };
  });

  // Añadimos manualmente los modelos gratuitos que hemos validado por fuera
  // (NVIDIA NIM, etc.) en una fase posterior, o los marcamos aquí si la API no los cubre.
  enrichedModels.push({
    id: 'deepseek-v4-flash-nvidia',
    name: 'DeepSeek V4.1 Flash (NVIDIA NIM)',
    provider: 'nvidia',
    description: 'Modelo gratuito para prototipado y atención al cliente. Límite 40 RPM.',
    context_window: 128000,
    cost_per_1m_input: 0,
    cost_per_1m_output: 0,
    tags: ['free', 'customer-service', 'automation'],
  });

  await fs.writeFile(
    './public/models.json',
    JSON.stringify(enrichedModels, null, 2)
  );
  console.log(`✅ models.json generado con ${enrichedModels.length} modelos.`);
}

buildModelsJson().catch(console.error);