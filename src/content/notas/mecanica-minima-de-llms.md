---
title: "Lab 02: Custo real de formatos no contexto, KV Cache e erro composto em agentes"
date: 2026-12-09
summary: "Medição prática comparando JSON indentado, minificado e TSV em tokens, pressão de VRAM em KV Cache e simulação de 1.000 cadeias multi-step."
tags: ["ia", "arquitetura", "lab", "finops"]
checkpointId: "cp-llm-behavior"
labPath: "labs/02-context-token-budget"
---

Discutir janela de contexto de 1M de tokens no abstrato esconde quanto custa colocar dados mal formatados no prompt e quantos passos um fluxo agêntico aguenta antes de falhar.

## O experimento executado (`labs/02-context-token-budget/run.mjs`)

Escrevi um script reproduzível medindo três pontos práticos que afetam latência e confiabilidade em produção:

1. Custo aproximado de tokens ao serializar os mesmos 20 registros em JSON indentado, JSON minificado e TSV compacto.
2. Crescimento da pressão de memória do KV Cache conforme contexto e concorrência sobem.
3. Simulação de 1.000 execuções (seed fixa) para testar o efeito de erro composto em cadeias de 15 passos vs 5 passos com e sem verificação + retry local.

Comando executado:

```bash
bun labs/02-context-token-budget/run.mjs
```

Saída real observada:

```text
=== 1. Custo de representacao para os mesmos 20 registros ===
JSON indentado     |  3882 chars | ~1084 tokens
JSON minificado    |  3161 chars | ~ 976 tokens
TSV compacto       |  2132 chars | ~ 588 tokens

=== 2. Pressao de KV Cache (ordem de grandeza Llama-3-70B estilo GQA) ===
context=  8192 tokens x  1 users -> ~2.50 GB so em KV Cache
context= 32768 tokens x  8 users -> ~80.00 GB so em KV Cache
context=131072 tokens x 16 users -> ~640.00 GB so em KV Cache

=== 3. Simulacao de erro composto (1.000 execucoes por cenario, seed fixa) ===
15 passos sem retry (p=0.95)               -> 44.5% sucesso ponta a ponta
15 passos com 1 retry + gate (p=0.95)      -> 96.5% sucesso ponta a ponta
5 passos bem isolados sem retry (p=0.98)   -> 91.4% sucesso ponta a ponta
```

## O que mudou na prática com os números

- **Serialização errada queima orçamento de prefill:** apenas trocar JSON indentado (~1084 tokens) por TSV compacto (~588 tokens) para tabular dados de entrada cortou cerca de **45,7% dos tokens** na amostra medida. Em escala, isso reduz diretamente TTFT (limitado por compute-bound no prefill) e pressão no KV Cache.
- **Janela grande multiplica VRAM em concorrência:** passar de 8k (1 usuário) para 128k (16 usuários simultâneos) leva o KV Cache de ~2.50 GB para ~640 GB em FP16 no exemplo dimensionado. Mesmo com GQA e PagedAttention reduzindo desperdício e fragmentação, contexto longo concorrente nunca é de graça.
- **Autonomia longa sem verificação quebra:** com acerto individual de 95% por etapa, uma cadeia de 15 passos sem gate intermediário fechou apenas **44.5%** das execuções na simulação. Ao introduzir validação determinística com 1 tentativa de correção local por passo, a taxa subiu para **96.5%**.

## Regras derivadas para arquitetura

- **Entrada compacta, saída tipada:** envie listas/tabelas em formato enxuto (TSV ou Markdown limpo) quando possível e reserve JSON Schema estrito para a saída que precisa de parser confiável.
- **Atenção não é uniforme:** estudos de lost in the middle mostram queda de precisão no meio do contexto quando há ruído. Coloque contexto estático cacheável no início e dados críticos nas bordas, filtrando distratores antes da chamada.
- **Quebre fluxos longos:** prefira 5 passos bem isolados com verificação determinística e retry controlado do que um loop autônomo aberto tentando resolver tudo de uma vez (o gargalo de decode torna respostas longas e repetições caras em TPOT porque a fase é memory-bound).
