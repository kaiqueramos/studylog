# studylog

Registro público de estudos, leituras de papers e anotações técnicas de Kaique Ramos.

## Como adicionar uma nova nota

1. Crie um arquivo `.md` dentro de `src/content/notas/` (por exemplo, `kv-cache-na-pratica.md`).
2. Adicione o cabeçalho no topo do arquivo:

```markdown
---
title: "Título da nota"
date: 2026-12-10
summary: "Resumo curto em uma frase."
tags: ["ia", "arquitetura"]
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
