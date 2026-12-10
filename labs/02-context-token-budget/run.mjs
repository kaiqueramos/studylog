/**
 * Lab 02 - Orcamento real de contexto, KV Cache e erro composto em agentes.
 * Mede bytes/char/heuristica de tokens entre formatos e simula 1.000 cadeias multi-step.
 */

function estimateTokens(text) {
  // Heuristica conservadora por classe de caractere:
  // ASCII puro ~ 4 chars/token; acentos e pontuacao JSON densa fragmentam mais (~2.6 chars/token).
  let tokens = 0;
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code > 127) {
      tokens += 0.65;
    } else if ('{}[]":,'.includes(ch)) {
      tokens += 0.45;
    } else if (ch === ' ' || ch === '\n') {
      tokens += 0.15;
    } else {
      tokens += 0.27;
    }
  }
  return Math.ceil(tokens);
}

const sampleRecords = Array.from({ length: 20 }, (_, i) => ({
  id: `req-${String(i + 1).padStart(3, '0')}`,
  status: i % 4 === 0 ? 'failed' : 'ok',
  latency_ms: 180 + i * 17,
  region: 'sa-east-1',
  note: 'Requisição processada com validação de esquema e checagem de política interna.',
}));

const prettyJson = JSON.stringify(sampleRecords, null, 2);
const compactJson = JSON.stringify(sampleRecords);
const tsvTable = [
  'id\tstatus\tlatency_ms\tregion\tnote',
  ...sampleRecords.map((r) => `${r.id}\t${r.status}\t${r.latency_ms}\t${r.region}\t${r.note}`),
].join('\n');

console.log('=== 1. Custo de representacao para os mesmos 20 registros ===');
for (const [label, payload] of [
  ['JSON indentado', prettyJson],
  ['JSON minificado', compactJson],
  ['TSV compacto', tsvTable],
]) {
  const tokens = estimateTokens(payload);
  console.log(`${label.padEnd(18)} | ${String(payload.length).padStart(5)} chars | ~${String(tokens).padStart(4)} tokens`);
}

console.log('\n=== 2. Pressao de KV Cache (ordem de grandeza Llama-3-70B estilo GQA) ===');
// Exemplo didatico de dimensionamento em FP16: ~0.32 MB por token de contexto acumulado (80 camadas, 8 KV heads * 128 dim * 2 * 2 bytes)
const mbPerToken = (80 * 8 * 128 * 2 * 2) / (1024 * 1024);
for (const [ctx, concurrency] of [
  [8192, 1],
  [32768, 8],
  [131072, 16],
]) {
  const vramGb = ((ctx * concurrency * mbPerToken) / 1024).toFixed(2);
  console.log(`context=${String(ctx).padStart(6)} tokens x ${String(concurrency).padStart(2)} users -> ~${vramGb} GB so em KV Cache`);
}

console.log('\n=== 3. Simulacao de erro composto (1.000 execucoes por cenario, seed fixa) ===');
let seed = 42;
function nextRand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

function simulateAgentChain(steps, perStepReliability, retriesPerStep, trials = 1000) {
  let successes = 0;
  for (let t = 0; t < trials; t++) {
    let okChain = true;
    for (let s = 0; s < steps; s++) {
      let stepOk = false;
      for (let r = 0; r <= retriesPerStep; r++) {
        if (nextRand() < perStepReliability) {
          stepOk = true;
          break;
        }
      }
      if (!stepOk) {
        okChain = false;
        break;
      }
    }
    if (okChain) successes += 1;
  }
  return ((successes / trials) * 100).toFixed(1);
}

for (const [label, steps, p, retries] of [
  ['15 passos sem retry (p=0.95)', 15, 0.95, 0],
  ['15 passos com 1 retry + gate (p=0.95)', 15, 0.95, 1],
  ['5 passos bem isolados sem retry (p=0.98)', 5, 0.98, 0],
]) {
  const rate = simulateAgentChain(steps, p, retries);
  console.log(`${label.padEnd(42)} -> ${rate}% sucesso ponta a ponta`);
}
