---
title: "Lab 01: Gates determinísticos antes de código gerado por agente ir para review"
date: 2026-12-10
summary: "Por que pedir educação no prompt falha no SDLC agêntico e como um validador de 3ms bloqueia pacote alucinado, segredo vazado e schema quebrado antes do PR humano."
tags: ["sdlc", "agentes", "lab", "segurança"]
checkpointId: "cp-agentic-sdlc"
labPath: "labs/01-sdlc-gate"
---

Colocar agentes de IA para abrir PRs sem verificação automática transfere revisão cara para humanos e cria risco de segurança. A regra prática de Agentic SDLC é simples: nunca use outro LLM caro para checar o que uma regra determinística resolve em milissegundos.

## O problema que este lab testa

Quando um agente escreve código, arquivos de configuração ou scripts de setup, quatro falhas acontecem com frequência suficiente para quebrar produção:

1. **Contrato quebrado:** a resposta não respeita o JSON Schema esperado pelo orquestrador.
2. **Slopsquatting / pacote alucinado:** o modelo importa uma biblioteca que não existe no `package.json` (ou pior, um nome plausível que um atacante pode registrar).
3. **Vazamento de segredo:** chaves ou tokens hardcoded no arquivo gerado.
4. **Comando destrutivo ou inseguro:** scripts com `curl ... | sh`, `eval()` ou remoção recursiva arriscada.

## O experimento executado (`labs/01-sdlc-gate/run.mjs`)

Implementei um validador local em JavaScript que inspeciona o artefato gerado antes de qualquer abertura de PR, cruzando os imports contra o `package.json` real do projeto e aplicando checagens de contrato, segredo e sandbox.

Comando executado:

```bash
bun labs/01-sdlc-gate/run.mjs
```

Saída real observada:

```text
[PASS] case-01-clean-pr
[BLOCK] case-02-hallucinated-package
  - DEPS(src/lib/client.ts): dependencia nao declarada "astro-ultra-fast-client"
[BLOCK] case-03-leaked-secret-and-shell
  - SECURITY(scripts/setup.sh): possivel segredo detectado (Generic API Key)
  - SANDBOX(scripts/setup.sh): padrao perigoso (curl pipe shell)
[BLOCK] case-04-broken-schema
  - SCHEMA: campo summary ausente ou curto demais
  - SCHEMA: lista files obrigatoria

Resumo: 4 artefatos avaliados, 3 bloqueados, 0 tokens gastos, 3.22ms
```

## O que os números mostram

- **Custo zero de inferência:** os 3 artefatos problemáticos foram barrados em **3.22ms** sem chamar nenhum modelo juiz.
- **Feedback acionável para autocorreção:** em vez de responder "tente de novo", cada erro retorna código e caminho exato (`DEPS(src/lib/client.ts)`). Em um fluxo com agente, essa saída volta para o próprio agente corrigir antes de incomodar um revisor humano.
- **Limitação honesta do gate simples:** regex e checagem de AST pegam padrão conhecido e dependência não declarada, mas não garantem que a lógica de negócio está certa. Para lógica, entram testes unitários, compilador e cobertura no CI após esse primeiro filtro.

## Regra para arquitetura em produção

- **Prompt não é controle de segurança:** trate qualquer instrução de "nunca vaze chaves" no system prompt como sugestão, nunca como barreira.
- **Ordem certa na esteira:** `JSON Schema estrito` -> `lint/segredos/dependências` -> `compilação e testes` -> só então review humano ou avaliação semântica.
- **Menor contexto possível:** carregue Agent Skills por tarefa no pipeline para o agente já gerar código dentro das convenções do repositório, reduzindo retrabalho antes mesmo do gate rodar.
