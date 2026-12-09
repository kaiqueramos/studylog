# studylog

Registro público de estudos, leituras de papers e anotações técnicas de Kaique Ramos.

## Regra de interligação (Roadmap <-> Blog)

As regras permanentes do repositório estão documentadas em `AGENTS.md`:

- Cada checkpoint em `src/data/roadmap.ts` possui `resources` (vídeos, papers, docs e artigos verificados) e `noteUrl` quando houver post correspondente.
- Cada nota em `src/content/notas/*.md` pode declarar `checkpointId` no frontmatter para gerar atalhos automáticos entre a listagem, o artigo e `/roadmap/?cp=<checkpointId>`.

## Como adicionar uma nova nota

1. Crie um arquivo `.md` dentro de `src/content/notas/` (por exemplo, `estatistica-critica-e-benchmarks.md`).
2. Adicione o cabeçalho no topo do arquivo:

```markdown
---
title: "Título da nota"
date: 2026-12-10
summary: "Resumo curto em uma frase."
tags: ["estatística", "método"]
checkpointId: "cp-stats-benchmarks"
---

Conteúdo em Markdown aqui.
```

3. Faça commit e push na branch `main`. O workflow do GitHub Actions recompila e publica no GitHub Pages automaticamente.

## Desenvolvimento local

Requer Node `>=22.23.4` (ou Bun):

```bash
npm install
npm run dev
# ou via Bun:
bun --bun run dev
```

Build de produção:

```bash
npm run build
```
