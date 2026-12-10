# AGENTS.md - Regras do Repositório studylog

Este repositório é o caderno público de laboratório e o roadmap de arquitetura de IA em produção de Kaique Ramos.

## Regra de propósito e tom (obrigatória)

Tudo neste repositório (notas, labs, roadmap, glossário e materiais) existe para **aprender construindo em produção**: projetar, executar código, medir comportamento real, quebrar e documentar o aprendizado.

- Nunca enquadrar textos como guia de "como vencer discussão/debate" ou autopromoção.
- Focar sempre em mecânica prática, evidência medida em execução (`ms`, tokens, `$`, taxa de falha), onde a solução quebra e qual decisão de arquitetura sai disso.

## Regra de ouro: Skin in the Game (Labs executáveis)

Resumo teórico sozinho não vai para o feed principal do blog (`draft: false`).

- Toda nota publicada no feed deve nascer de um experimento executável na pasta `labs/<nome>/` com código reproduzível, comando documentado e números reais observados na execução.
- Declarar `labPath: "labs/<nome>"` no frontmatter da nota quando houver código reproduzível associado.
- Notas de revisão teórica sem experimento rodado permanecem com `draft: true` até ganharem um lab prático.

## Regra obrigatória: interligação entre Roadmap, Blog e Materiais de Apoio

Todo ponto de estudo (checkpoint em `src/data/roadmap.ts`) e toda nota publicada (`src/content/notas/*.md`) seguem ligação bidirecional:

1. **Cada checkpoint no Roadmap (`src/data/roadmap.ts`):**
   - Deve manter sequência linear única (`requires` apontando para o checkpoint imediatamente anterior, sem bifurcações).
   - Deve conter `resources`: lista de materiais de apoio verificados (vídeos, papers, artigos, documentações ou repositórios) com `type`, `title`, `url` e `source`. Nunca inventar URLs; validar antes de adicionar.
   - Deve apontar para sua nota correspondente no blog via `noteUrl` (`/notas/<slug>/`) apenas quando a nota estiver publicada (`draft: false`).

2. **Cada nota no Blog (`src/content/notas/*.md`):**
   - Deve declarar `checkpointId` no frontmatter quando corresponder a um checkpoint do roadmap (ex.: `checkpointId: "cp-agentic-sdlc"`).
   - A página do post (`src/pages/notas/[slug].astro`) e a listagem inicial (`src/pages/index.astro`) devem exibir automaticamente o atalho de volta para `/roadmap/?cp=<checkpointId>`, os materiais de apoio e o link para o `labPath`.

3. **Deep linking no Roadmap (`src/pages/roadmap.astro`):**
   - `/roadmap/?cp=<checkpointId>` deve selecionar automaticamente o nó, centralizar a rolagem lateral nele e abrir seu inspetor com entregas, link para a nota do blog e materiais de apoio.

## Regra obrigatória: Glossário vivo e links automáticos

Todo termo técnico menos óbvio, estatístico ou jargão que aparecer nas notas (`p-value`, `p-hacking`, `KV Cache`, `slopsquatting`, `holdout`, `ablation`, etc.) deve estar registrado em `src/data/glossary-entries.mjs`:

- Preferir o termo original consolidado (ex.: `p-value` e `p-hacking`) e informar nomes alternativos em `alsoKnownAs`.
- Escrever definição curta, explicação direta em português claro e armadilha comum quando houver.
- O plugin `src/plugins/remark-glossary-links.mjs` transforma automaticamente toda ocorrência desses termos no corpo das notas em links para `/studylog/glossario/#<id>`, e a página `/glossario/` lista automaticamente os posts onde cada termo aparece.

## Estilo e qualidade

- Idioma padrão do conteúdo: português (pt-BR), direto e sem enchimento.
- Não usar travessão (`—`) nem meia-risca (`–`) em textos visíveis do site; usar hífen `-`, vírgula ou dois-pontos.
- Links internos devem sempre usar `withBase(...)` de `src/lib/url.ts` para respeitar `base: '/studylog'`.
- Build local: usar `bun --bun run build` quando o Node do ambiente for `<22.23.4`.
