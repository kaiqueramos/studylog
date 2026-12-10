---
title: "Estatística crítica para ler benchmarks e evitar p-hacking"
date: 2026-12-09
summary: "O que p-value realmente mede, por que testar 20 prompts cria falso vencedor e como dimensionar evals com intervalo de confiança."
tags: ["estatística", "evals", "método"]
checkpointId: "cp-stats-benchmarks"
---

Ao ler benchmarks ou testar mudanças em prompts e modelos, o erro mais comum não está no código, mas em interpretar mal os números. Entender o que um p-value realmente mede, evitar comparações infladas e calcular o tamanho da incerteza muda como você avalia qualquer experimento.

## O que o p-value realmente significa

O erro mais comum é ler `p = 0.03` como "há 97% de chance de a mudança nova ser melhor". Isso é falso.

O **p-value** responde apenas a uma pergunta condicional: *se não houvesse diferença real nenhuma entre o modelo A e o modelo B (hipótese nula), qual seria a probabilidade de observar uma diferença pelo menos tão extrema quanto a desta amostra?*

Ele não mede a probabilidade de a sua hipótese ser verdadeira, nem mede o **tamanho do efeito**. Com amostra gigante, uma diferença irrelevante de `0.2%` dá `p < 0.001`. Com amostra minúscula, uma melhoria real de `15%` pode dar `p = 0.18`.

## Múltiplas comparações e p-hacking

Imagine testar **20 variações de prompt** em um conjunto pequeno de validação usando limiar `alpha = 0.05` (prática conhecida como p-hacking). Mesmo que todas as 20 variações sejam equivalentes na prática, a probabilidade de pelo menos uma dar `p < 0.05` por puro acaso é:

```text
1 - (0.95 ^ 20) = 0.6415 (64.2% de chance de falso positivo)
```

Ao escolher o vencedor e levar só ele para frente sem validar em um conjunto separado (holdout), a performance cai em produção por **regressão à média**.

## Tamanho de amostra e intervalo de confiança

Em evals de IA (muitas vezes com saídas binárias: passou ou falhou), um intervalo de confiança simples mostra o tamanho da incerteza.

Para uma proporção estimada perto de `50%` com margem de erro de `+/- 5 pontos percentuais` e 95% de confiança, você precisa de cerca de **384 casos independentes**. Em uma suíte com apenas **30 exemplos**, a margem de erro passa de `+/- 17 pontos`: qualquer diferença menor que isso dentro de um único teste costuma ser ruído estatístico.

## Três checagens ao avaliar um experimento

1. **Mostre a incerteza:** reporte intervalo de confiança (bootstrap ou Wilson) ao lado da média.
2. **Separe busca de prova:** itere prompts em `dev`, mas só confirme ganho no conjunto `holdout` que não guiou os ajustes.
3. **Segmente antes de agregar:** o paradoxo de Simpson acontece quando um modelo piora em dois segmentos isolados ou melhora na média apenas por mudança na proporção de casos fáceis.
