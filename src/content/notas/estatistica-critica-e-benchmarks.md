---
title: "Lab 03: Simulando p-hacking e tamanho de amostra em um Eval Harness"
date: 2026-12-08
summary: "Simulação com 500 equipes testando 20 prompts iguais: 22.4% acharam vencedor falso em N=30 (70.1% aparentes) que desabou para 50.1% no holdout."
tags: ["evals", "estatística", "lab"]
checkpointId: "cp-stats-benchmarks"
labPath: "labs/03-eval-noise-sim"
---

Quando alguém testa dezenas de variações de prompt em uma suíte pequena de avaliação e escolhe o melhor placar para ir para produção, o ganho quase sempre evapora depois. Em vez de ficar só na teoria sobre p-value, montei uma simulação reproduzível para enxergar o tamanho exato do estrago.

## O experimento executado (`labs/03-eval-noise-sim/run.mjs`)

O script simula **500 equipes** testando **20 variações de prompt** contra um baseline em um conjunto pequeno (`N = 30` exemplos). O detalhe controlado da simulação: **todos os prompts têm exatamente a mesma taxa real de acerto (50%)**. Qualquer vencedor aparente é ruído puro.

Sempre que uma equipe encontra ao menos uma variante ganhando do baseline com `p-value < 0.05`, essa "melhor variante" é validada em um conjunto holdout separado de `N = 400` exemplos. O script também calcula a margem de erro de Wilson (95%) conforme o tamanho do eval cresce.

Comando executado:

```bash
bun labs/03-eval-noise-sim/run.mjs
```

Saída real observada:

```text
=== Lab 03: Efeito p-hacking com 20 prompts iguais (taxa real = 50%) ===
Equipes simuladas: 500 | Variantes testadas por equipe: 20 | N(dev)=30
Equipes que acharam "vencedor significativo" (p-value < 0.05): 112/500 (22.4%)
Media aparente desses "vencedores" no dev (N=30): 70.1%
Media real deles ao validar em holdout (N=400): 50.1%

=== Margem de erro Wilson (95% CI) em taxa de 50% por tamanho do eval ===
N=  30 casos -> margem de erro +/- 16.8 pontos percentuais
N= 100 casos -> margem de erro +/- 9.6 pontos percentuais
N= 384 casos -> margem de erro +/- 5.0 pontos percentuais
N=1000 casos -> margem de erro +/- 3.1 pontos percentuais
```

## O que a simulação prova na prática

- **1 em cada 5 equipes caiu na armadilha:** mesmo com todas as 20 variantes sendo idênticas à linha de base, **112 de 500 equipes (22.4%)** observaram ao menos um vencedor unidirecional com `p-value < 0.05` (esse efeito de múltiplas comparações é o p-hacking).
- **A queda por regressão à média foi brutal:** no conjunto `dev` (`N=30`), esses vencedores pareciam bater **70.1%** de acerto. Ao rodar o mesmo vencedor no holdout (`N=400`), a taxa real despencou para **50.1%**.
- **Por que `p = 0.03` engana:** o p-value não significa "97% de chance do prompt B ser melhor". Ele só responde: *se os dois fossem idênticos (hipótese nula), qual a chance desse placar sair por sorte?* Quando você repete o sorteio 20 vezes, o acaso aparece.
- **30 casos é ruído demais:** com `N=30`, a margem do intervalo de confiança passa de **+/- 16.8 pontos percentuais**. Para reduzir a margem a **+/- 5.0 pontos**, o eval precisa de perto de **384 casos independentes**.

## Regras para operar seu Eval Harness

1. **Nunca valide no mesmo dataset em que você iterou:** ajuste prompts no conjunto `dev`, mas só promova mudança após passar no holdout cego.
2. **Exiba o intervalo de confiança no CI:** um ganho pequeno dentro da margem de erro não deve acionar troca de modelo ou promoção automática.
3. **Segmente antes de confiar na média:** agregações escondem o paradoxo de Simpson quando a distribuição de casos fáceis muda entre versões.
