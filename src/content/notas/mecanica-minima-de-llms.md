---
title: "Mecânica mínima de LLMs para decisões de arquitetura"
date: 2026-12-08
summary: "Prefill vs decode, KV cache, perda de contexto no meio e a conta de erro composto que derruba promessas de agentes."
tags: ["ia", "arquitetura"]
checkpointId: "cp-llm-behavior"
---

Grande parte das discussões confusas sobre IA acontece quando tratamos um modelo autoregressivo como se fosse um humano lendo e pensando em silêncio. Entender quatro peças da mecânica de inferência resolve metade dos mal-entendidos.

## Prefill e Decode não têm o mesmo gargalo

Quando um prompt entra no modelo, a inferência acontece em duas fases distintas:

- **Prefill:** o modelo processa todos os tokens de entrada em paralelo para montar o estado inicial. É uma fase limitada por poder de computação (compute-bound).
- **Decode:** o modelo gera um token de cada vez, lendo os pesos do modelo e o histórico da memória a cada passo. É uma fase limitada por largura de banda de memória (memory-bound).

Por isso o tempo até o primeiro token (TTFT) escala diferente do tempo por token de saída (TPOT). Aumentar contexto pesa no prefill e na memória de GPU; gerar respostas longas pesa no decode.

## O custo real do KV Cache

Para não recalcular as chaves (Keys) e valores (Values) de atenção de todo o histórico a cada novo token gerado, a engine de inferência guarda esses vetores em VRAM no chamado **KV Cache**.

Quanto maior a janela de contexto e o número de requisições simultâneas, maior a pressão de memória. Técnicas como GQA (Grouped-Query Attention) e PagedAttention existem justamente para reduzir esse desperdício de VRAM, não para "melhorar a inteligência" do modelo.

## Contexto grande não significa atenção uniforme

Colocar 100 mil tokens no prompt não garante que o modelo trate cada trecho com o mesmo peso. Estudos empíricos mostram degradação no meio do contexto (*lost in the middle*) e queda de precisão conforme aumenta a densidade de distratores.

Na prática, janela grande ajuda quando você precisa de visão ampla de poucos documentos limpos, não quando joga ruído sem curadoria esperando que o modelo filtre tudo sozinho.

## A conta de erro composto em agentes

Fluxos multi-etapas sofrem de multiplicação de probabilidade. Se cada passo de um agente acerta 95% das vezes de forma independente, a chance de uma cadeia de 15 passos terminar sem erro cai para menos da metade:

```text
0.95 ^ 15 = 0.463 (46.3% de sucesso ponta a ponta)
```

Sem verificação determinística entre passos, limites claros de tentativa e escopo pequeno, adicionar mais autonomia reduz a confiabilidade em vez de aumentar.
