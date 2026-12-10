export type PhaseId = 'inicio' | 'meio' | 'fim';
export type LevelId = 'base' | 'profundidade' | 'maestria';
export type ResourceType = 'video' | 'paper' | 'artigo' | 'doc' | 'repo' | 'dados';

export interface ResourceItem {
  type: ResourceType;
  title: string;
  url: string;
  source?: string;
}

export interface Subcheckpoint {
  id: string;
  title: string;
  artifact?: string;
}

export interface Checkpoint {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  theme: string;
  level: LevelId;
  masteryCriterion: string;
  noteUrl?: string;
  resources: ResourceItem[];
  requires: string[];
  grid: {
    col: number;
    row: number;
    spanRows?: number;
  };
  subcheckpoints: Subcheckpoint[];
}

export interface RoadmapArea {
  id: string;
  code: string;
  phase: PhaseId;
  title: string;
  subtitle: string;
  icon:
    | 'hard-drives'
    | 'function'
    | 'chart-bar'
    | 'cpu'
    | 'sliders-horizontal'
    | 'stack'
    | 'aperture'
    | 'flask'
    | 'shield-check';
  checkpoints: Checkpoint[];
}

export const PHASE_META: Record<
  PhaseId,
  { code: string; title: string; short: string; description: string }
> = {
  inicio: {
    code: 'Fase 1',
    title: 'Arquitetura Base e SDLC',
    short: '1. Arquitetura Base e SDLC',
    description:
      'Engenharia de contexto, gates determinísticos na esteira, contratos MCP e sistemas distribuídos para rodar IA em produção.',
  },
  meio: {
    code: 'Fase 2',
    title: 'Orquestração, Dados e FinOps',
    short: '2. Orquestração, Dados e FinOps',
    description:
      'Seleção de modelos, busca híbrida auditável, topologias multi-agente, sandboxing e economia de inferência em escala.',
  },
  fim: {
    code: 'Fase 3',
    title: 'Evals, Segurança e Critério',
    short: '3. Evals, Segurança e Critério',
    description:
      'Eval harness em CI, validação estatística aplicada, red teaming contra prompt injection/PII e dissecação prática de papers.',
  },
};

export const LEVEL_META: Record<LevelId, { label: string; short: string }> = {
  base: { label: 'Nível 1: Base', short: 'Base' },
  profundidade: { label: 'Nível 2: Profundidade', short: 'Profundidade' },
  maestria: { label: 'Nível 3: Maestria', short: 'Maestria' },
};

export const RESOURCE_TYPE_LABEL: Record<ResourceType, string> = {
  video: 'Vídeo',
  paper: 'Paper',
  artigo: 'Artigo',
  doc: 'Doc',
  repo: 'Repo',
  dados: 'Dados',
};

export const ROADMAP_AREAS: RoadmapArea[] = [
  {
    id: 'sdlc-contexto',
    code: 'A1',
    phase: 'inicio',
    title: 'SDLC Agêntico e Orçamento de Contexto',
    subtitle: 'Colocar agentes na esteira de engenharia com specs verificáveis, gates determinísticos e controle de contexto.',
    icon: 'aperture',
    checkpoints: [
      {
        id: 'cp-agentic-sdlc',
        code: '1.1',
        shortTitle: 'Agentic SDLC e Gates',
        title: 'Specs executáveis, Agent Skills e gates determinísticos no SDLC',
        theme: 'Agentic SDLC',
        level: 'base',
        masteryCriterion: 'Operar agentes na esteira onde código gerado só avança se passar por contrato, linter, segurança e testes determinísticos.',
        noteUrl: '/notas/sdlc-agentico-gates-deterministicos/',
        resources: [
          {
            type: 'artigo',
            title: 'Building Effective Agents',
            url: 'https://www.anthropic.com/research/building-effective-agents',
            source: 'Anthropic Engineering',
          },
          {
            type: 'doc',
            title: 'Prompt Engineering Overview',
            url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
            source: 'Anthropic Docs',
          },
        ],
        requires: [],
        grid: { col: 1, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-deterministic-gates',
            title: 'Gates determinísticos pré-review (schema, dependências existentes, segredos e padrões perigosos)',
            artifact: 'Lab 01: validador automático em 3ms antes do PR humano',
          },
          {
            id: 'sub-spec-driven-sdlc',
            title: 'Specs executáveis e critérios de aceite verificáveis antes de acionar agente de código',
            artifact: 'Lab: template de spec ligado a testes de regressão',
          },
          {
            id: 'sub-agent-skills',
            title: 'Design de Agent Skills modulares: carregamento sob demanda em vez de prompt global inchado',
            artifact: 'Lab: medir redução de tokens por skill isolada',
          },
        ],
      },
      {
        id: 'cp-llm-behavior',
        code: '1.2',
        shortTitle: 'Contexto e Tokenização',
        title: 'Orçamento de contexto, tokenização BPE e limites estruturais',
        theme: 'Mecânica de Contexto',
        level: 'base',
        masteryCriterion: 'Dimensionar prompts e formatos de saída sabendo quanto custa em tokens, VRAM e degradação de atenção.',
        noteUrl: '/notas/mecanica-minima-de-llms/',
        resources: [
          {
            type: 'video',
            title: "Let's build the GPT Tokenizer",
            url: 'https://www.youtube.com/watch?v=zduSFxRajkE',
            source: 'Andrej Karpathy',
          },
          {
            type: 'paper',
            title: 'Lost in the Middle: How Language Models Use Long Contexts',
            url: 'https://arxiv.org/abs/2307.03172',
            source: 'arXiv (Liu et al.)',
          },
        ],
        requires: ['cp-agentic-sdlc'],
        grid: { col: 1, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-bpe-format-cost',
            title: 'Custo real de formatos no contexto (JSON indentado vs minificado vs TSV) e tokenização em PT-BR',
            artifact: 'Lab 02: benchmark medindo queda de ~45% em tokens',
          },
          {
            id: 'sub-context-degradation',
            title: 'Lost in the middle e janela efetiva vs janela anunciada conforme sobe a densidade de ruído',
            artifact: 'Lab: injetar fato crítico no meio vs bordas do prompt',
          },
          {
            id: 'sub-sampling-variance',
            title: 'Geração autoregressiva, temperatura=0 sem determinismo absoluto e variância em GPU',
            artifact: 'Lab: medir variação de saída com seed/temperature=0',
          },
        ],
      },
    ],
  },
  {
    id: 'mcp-distribuido',
    code: 'A2',
    phase: 'inicio',
    title: 'Contratos MCP e Sistemas Distribuídos para IA',
    subtitle: 'Interfaces tipadas de ferramentas e resiliência onde chamadas de modelo são lentas, caras e instáveis.',
    icon: 'hard-drives',
    checkpoints: [
      {
        id: 'cp-mcp-contracts',
        code: '2.1',
        shortTitle: 'MCP Servers e Contratos',
        title: 'Tool calling tipado, MCP Servers seguros e validação estrita',
        theme: 'MCP & Ferramentas',
        level: 'profundidade',
        masteryCriterion: 'Projetar e publicar MCP servers em TypeScript com validação de schema, erros acionáveis e menor privilégio.',
        resources: [
          {
            type: 'doc',
            title: 'Model Context Protocol - Specification & Guides',
            url: 'https://modelcontextprotocol.io',
            source: 'MCP Official',
          },
          {
            type: 'repo',
            title: 'modelcontextprotocol/docs',
            url: 'https://github.com/modelcontextprotocol/docs',
            source: 'GitHub',
          },
        ],
        requires: ['cp-llm-behavior'],
        grid: { col: 1, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-structured-outputs',
            title: 'Tool calling, JSON Schema estrito e mensagens de erro acionáveis devolvidas para autocorreção',
            artifact: 'Lab: schema validator que ensina o modelo a corrigir o payload',
          },
          {
            id: 'sub-mcp-server-ts',
            title: 'Arquitetura de MCP Server (tools, resources, prompts), transporte, autenticação e testes',
            artifact: 'Lab: publicar MCP Server funcional em TypeScript/Node',
          },
          {
            id: 'sub-config-versioning',
            title: 'Versionamento acoplado de prompts, schemas de tools, modelos e suítes de regressão',
            artifact: 'Lab: manifest único permitindo rollback atômico',
          },
        ],
      },
      {
        id: 'cp-dist-resilience',
        code: '2.2',
        shortTitle: 'Resiliência e Workflows',
        title: 'Idempotência, rate limits e workflows duráveis em produção',
        theme: 'Sistemas Distribuídos',
        level: 'profundidade',
        masteryCriterion: 'Evitar ações duplicadas, tempestade de retries e perda de estado em fluxos longos de agentes.',
        resources: [
          {
            type: 'artigo',
            title: 'Making retries safe with idempotent APIs',
            url: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-apis/',
            source: 'AWS Builders Library',
          },
          {
            type: 'artigo',
            title: 'Timeouts, retries, and backoff with jitter',
            url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
            source: 'AWS Builders Library',
          },
        ],
        requires: ['cp-mcp-contracts'],
        grid: { col: 1, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-idempotency-retries',
            title: 'Idempotência em tool calls com efeito colateral, backoff exponencial com jitter e circuit breakers',
            artifact: 'Lab: cliente resiliente sob falhas injetadas 429/503',
          },
          {
            id: 'sub-durable-workflows',
            title: 'Filas com backpressure e checkpoints persistentes para retomar fluxos sem recomeçar do zero',
            artifact: 'Lab: retomar execução multi-etapas após queda no passo 3',
          },
          {
            id: 'sub-io-concurrency',
            title: 'Concorrência I/O-bound, streaming SSE e controle de RPM/TPM sem saturar o provedor',
            artifact: 'Lab: worker pool com semáforo e orçamento de tokens/min',
          },
        ],
      },
    ],
  },
  {
    id: 'modelos-rag',
    code: 'A3',
    phase: 'meio',
    title: 'Seleção de Modelos e RAG Auditável',
    subtitle: 'Escolher a arquitetura mais simples que resolve o problema e isolar busca de síntese em dados proprietários.',
    icon: 'chart-bar',
    checkpoints: [
      {
        id: 'cp-model-selection',
        code: '3.1',
        shortTitle: 'Seleção de Modelos',
        title: 'Baseline determinístico, seleção de modelos e arquitetura de contexto',
        theme: 'Decisão de Arquitetura',
        level: 'profundidade',
        masteryCriterion: 'Justificar em System Design quando usar regex/SQL, modelo pequeno, frontier, raciocínio, RAG ou fine-tuning.',
        resources: [
          {
            type: 'video',
            title: 'Intro to Large Language Models',
            url: 'https://www.youtube.com/watch?v=zjkBMFhNj_g',
            source: 'Andrej Karpathy',
          },
          {
            type: 'dados',
            title: 'Model Quality, Speed & Pricing Comparison',
            url: 'https://artificialanalysis.ai/',
            source: 'Artificial Analysis',
          },
          {
            type: 'paper',
            title: 'LoRA: Low-Rank Adaptation of Large Language Models',
            url: 'https://arxiv.org/abs/2106.09685',
            source: 'arXiv (Hu et al.)',
          },
        ],
        requires: ['cp-dist-resilience'],
        grid: { col: 2, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-when-not-llm',
            title: 'Regra do baseline determinístico: quando regex, SQL, BM25 ou código puro vencem LLM',
            artifact: 'Lab: comparar custo/latência de código vs LLM na mesma tarefa',
          },
          {
            id: 'sub-frontier-vs-open',
            title: 'Proprietários frontier vs abertos (MoE vs denso) vs modelos de raciocínio (test-time compute)',
            artifact: 'Lab: matriz medida de acerto vs $/tarefa e latência p95',
          },
          {
            id: 'sub-prompt-rag-ft',
            title: 'Decisão entre Prompt, RAG e Fine-Tuning (estilo/formato vs conhecimento mutável)',
            artifact: 'Lab: ADR documentando quando fine-tuning piora manutenção',
          },
        ],
      },
      {
        id: 'cp-hybrid-retrieval',
        code: '3.2',
        shortTitle: 'RAG e Busca Híbrida',
        title: 'Busca híbrida (BM25 + vetorial + RRF) e grounding estrito',
        theme: 'RAG Auditável',
        level: 'profundidade',
        masteryCriterion: 'Medir recall@k e MRR da busca antes da geração e garantir citações verificáveis sem invenção.',
        resources: [
          {
            type: 'artigo',
            title: 'Contextual Retrieval',
            url: 'https://www.anthropic.com/news/contextual-retrieval',
            source: 'Anthropic Engineering',
          },
          {
            type: 'paper',
            title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
            url: 'https://arxiv.org/abs/2005.11401',
            source: 'arXiv (Lewis et al.)',
          },
        ],
        requires: ['cp-model-selection'],
        grid: { col: 3, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-bm25-dense-rrf',
            title: 'Fusão híbrida BM25 + embeddings densos com RRF para códigos exatos e intenção semântica',
            artifact: 'Lab: demonstrar onde busca puramente vetorial erra IDs',
          },
          {
            id: 'sub-chunking-contextual',
            title: 'Chunking estrutural por seção, metadados, contextual retrieval e reranking',
            artifact: 'Lab: medir ganho de recall@5 antes vs depois do reranker',
          },
          {
            id: 'sub-grounding-citations',
            title: 'Métricas isoladas de busca (recall@k, MRR) e política explícita de "não encontrado"',
            artifact: 'Lab: separar falha de recuperação de alucinação de síntese',
          },
        ],
      },
    ],
  },
  {
    id: 'orquestracao-agentes',
    code: 'A4',
    phase: 'meio',
    title: 'Orquestração de Agentes e Execução Segura',
    subtitle: 'Controlar topologias multi-agente, erro composto e efeitos colaterais com isolamento em produção.',
    icon: 'cpu',
    checkpoints: [
      {
        id: 'cp-agent-topologies',
        code: '4.1',
        shortTitle: 'Topologias e Erro p^n',
        title: 'Padrões compostos, multi-agente e matemática do erro composto',
        theme: 'Orquestração',
        level: 'profundidade',
        masteryCriterion: 'Provar em benchmark quando multi-agente ajuda vs quando multiplica latência, tokens e falhas.',
        resources: [
          {
            type: 'artigo',
            title: 'Building Effective Agents',
            url: 'https://www.anthropic.com/research/building-effective-agents',
            source: 'Anthropic Engineering',
          },
          {
            type: 'artigo',
            title: 'LLM Powered Autonomous Agents',
            url: 'https://lilianweng.github.io/posts/2023-06-23-agent/',
            source: "Lil'Log (Lilian Weng)",
          },
          {
            type: 'paper',
            title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
            url: 'https://arxiv.org/abs/2210.03629',
            source: 'arXiv (Yao et al.)',
          },
        ],
        requires: ['cp-hybrid-retrieval'],
        grid: { col: 2, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-compound-error-math',
            title: 'Erro composto p^n e inserção de checkpoints determinísticos entre passos críticos',
            artifact: 'Lab: simular queda de confiabilidade em cadeias de 5 vs 15 passos',
          },
          {
            id: 'sub-workflow-patterns',
            title: 'Workflows estruturados (routing, chaining, evaluator-optimizer) vs loop aberto autônomo',
            artifact: 'Lab: implementar os 3 padrões na mesma tarefa e medir',
          },
          {
            id: 'sub-multiagent-overhead',
            title: 'Orçamento de handoff em multi-agente (contexto duplicado, 4x+ tokens e coordenação)',
            artifact: 'Lab: benchmark comparando single-agent vs multi-agent',
          },
        ],
      },
      {
        id: 'cp-hitl-platform',
        code: '4.2',
        shortTitle: 'Sandbox, HITL e K8s',
        title: 'Sandboxing, aprovação humana e runtime em Kubernetes',
        theme: 'Runtime Seguro',
        level: 'profundidade',
        masteryCriterion: 'Executar ferramentas de agentes isoladas em containers com dry-run, limites e rollback automático.',
        resources: [
          {
            type: 'doc',
            title: 'Kubernetes Concepts Overview',
            url: 'https://kubernetes.io/docs/concepts/overview/',
            source: 'Kubernetes Docs',
          },
        ],
        requires: ['cp-agent-topologies'],
        grid: { col: 3, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-hitl-rollback',
            title: 'Human-in-the-loop (HITL), modo dry-run obrigatório e rollback em tools de mutação',
            artifact: 'Lab: plano de diff aprovado antes de aplicar escrita',
          },
          {
            id: 'sub-k8s-workloads',
            title: 'Workloads em Kubernetes: resource limits, NetworkPolicy, secrets e probes (base CKA)',
            artifact: 'Lab: manifesto isolando MCP server e sandbox runner',
          },
          {
            id: 'sub-agent-budgets',
            title: 'Orçamento duro por execução: max steps, timeout global e teto financeiro de tokens',
            artifact: 'Lab: matar agente em loop infinito no limite configurado',
          },
        ],
      },
    ],
  },
  {
    id: 'finops-inferencia',
    code: 'A5',
    phase: 'meio',
    title: 'Economia de Inferência, Caching e FinOps Cloud',
    subtitle: 'Operar plataforma de IA com controle fino de TTFT, TPOT, prefix caching e custo por tarefa resolvida.',
    icon: 'stack',
    checkpoints: [
      {
        id: 'cp-latency-caching',
        code: '5.1',
        shortTitle: 'Latência e KV Cache',
        title: 'Prefill, Decode, KV Cache e prompt caching em produção',
        theme: 'Latência & Cache',
        level: 'profundidade',
        masteryCriterion: 'Diagnosticar gargalos de TTFT vs TPOT e cortar custo repetido ordenando prefixos cacheáveis.',
        resources: [
          {
            type: 'paper',
            title: 'Efficient Memory Management for LLM Serving with PagedAttention',
            url: 'https://arxiv.org/abs/2309.06180',
            source: 'arXiv (vLLM)',
          },
          {
            type: 'doc',
            title: 'Prompt Caching Guide',
            url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
            source: 'Anthropic Docs',
          },
        ],
        requires: ['cp-hitl-platform'],
        grid: { col: 2, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-ttft-tpot-mechanics',
            title: 'Prefill (compute-bound -> TTFT) vs Decode (memory-bound -> TPOT) no orçamento de UX',
            artifact: 'Lab: medir impacto do tamanho de input vs output',
          },
          {
            id: 'sub-kv-prefix-caching',
            title: 'KV Cache, PagedAttention e ordenação estática de system/tools para prefix caching',
            artifact: 'Lab: reestruturar prompt para atingir 70%+ de cache hit',
          },
          {
            id: 'sub-quantization-awareness',
            title: 'Impacto de quantização (FP8, INT8, AWQ) em VRAM, throughput e regressão de qualidade',
            artifact: 'Lab: checar trade-off de precisão antes de trocar modelo',
          },
        ],
      },
      {
        id: 'cp-finops-cloud',
        code: '5.2',
        shortTitle: 'FinOps e AI Gateway',
        title: 'AI Gateway, model routing, batching e governança cloud (AIP-C01)',
        theme: 'FinOps & Cloud',
        level: 'maestria',
        masteryCriterion: 'Reduzir custo por tarefa combinando roteamento dinâmico, Batch APIs e governança multi-tenant.',
        resources: [
          {
            type: 'doc',
            title: 'Amazon Bedrock Documentation',
            url: 'https://docs.aws.amazon.com/bedrock/',
            source: 'AWS Docs',
          },
          {
            type: 'dados',
            title: 'API Providers Speed, Latency & Pricing',
            url: 'https://artificialanalysis.ai/',
            source: 'Artificial Analysis',
          },
        ],
        requires: ['cp-latency-caching'],
        grid: { col: 3, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-model-routing',
            title: 'Roteamento dinâmico: modelo barato para triagem e escalonamento seletivo para frontier',
            artifact: 'Lab: router medindo custo médio por tarefa resolvida',
          },
          {
            id: 'sub-batch-streaming',
            title: 'Batch APIs assíncronas (50% menos custo) vs rotas interativas com streaming e max_tokens',
            artifact: 'Lab: separar fila batch de processamento síncrono',
          },
          {
            id: 'sub-bedrock-governance',
            title: 'Plataforma gerenciada (Bedrock / AI Gateway): quotas por tenant, fallback e guardrails',
            artifact: 'Lab: gateway com fallback multi-provedor e log de custo',
          },
        ],
      },
    ],
  },
  {
    id: 'evals-obs',
    code: 'A6',
    phase: 'fim',
    title: 'Eval Harness, Traces e CI Regression Gates',
    subtitle: 'Impedir regressões silenciosas antes de produção com evidência automatizada em cada commit.',
    icon: 'flask',
    checkpoints: [
      {
        id: 'cp-evals-design',
        code: '6.1',
        shortTitle: 'Eval Harness Real',
        title: 'Análise de falhas em traces e Eval Harness reproduzível',
        theme: 'Evals Aplicados',
        level: 'profundidade',
        masteryCriterion: 'Construir evals a partir de falhas reais, priorizando checks determinísticos e juízes calibrados.',
        resources: [
          {
            type: 'artigo',
            title: 'Your AI Product Needs Evals',
            url: 'https://hamel.dev/blog/posts/evals/',
            source: 'Hamel Husain',
          },
        ],
        requires: ['cp-finops-cloud'],
        grid: { col: 4, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-open-axial-coding',
            title: 'Inspeção manual de traces reais (open/axial coding) para mapear modos reais de falha',
            artifact: 'Lab: taxonomia de erros extraída de execuções reais',
          },
          {
            id: 'sub-det-vs-judge',
            title: 'Asserções determinísticas (JSON, testes, SQL válido) antes de recorrer a LLM-as-a-judge',
            artifact: 'Lab: harness híbrido em TS com relatório por categoria',
          },
          {
            id: 'sub-judge-calibration',
            title: 'Calibração de LLM-as-a-judge contra amostra humana (viés de tamanho, posição e família)',
            artifact: 'Lab: medir concordância do juiz automático vs gabarito humano',
          },
        ],
      },
      {
        id: 'cp-ci-observability',
        code: '6.2',
        shortTitle: 'CI Gates e Tracing',
        title: 'CI regression gates, tracing distribuído e replay',
        theme: 'Observabilidade & CI',
        level: 'maestria',
        masteryCriterion: 'Bloquear PRs que degradam qualidade, p95 ou custo e reproduzir qualquer falha de produção via trace.',
        resources: [
          {
            type: 'artigo',
            title: 'Evaluation-Driven Development & CI Gates',
            url: 'https://hamel.dev/blog/posts/evals/',
            source: 'Hamel Husain',
          },
        ],
        requires: ['cp-evals-design'],
        grid: { col: 4, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-distributed-tracing',
            title: 'Tracing por etapa (latência, tokens, tool calls, linhagem em Parquet) e replay de falhas',
            artifact: 'Lab: trace completo permitindo reexecutar caso problemático',
          },
          {
            id: 'sub-ci-eval-gate',
            title: 'Eval harness no GitHub Actions bloqueando regressões de qualidade, p95 e $/tarefa',
            artifact: 'Lab: workflow de CI falhando automaticamente em regressão',
          },
          {
            id: 'sub-online-ab-impact',
            title: 'Monitoramento pós-deploy ligando score offline a retrabalho humano e adoção real',
            artifact: 'Lab: painel simples de deriva entre dev e produção',
          },
        ],
      },
    ],
  },
  {
    id: 'stats-rigor',
    code: 'A7',
    phase: 'fim',
    title: 'Rigor Estatístico Dentro do Eval Harness',
    subtitle: 'Evitar que amostra pequena, p-hacking ou métrica errada enganem seu próprio benchmark.',
    icon: 'function',
    checkpoints: [
      {
        id: 'cp-stats-benchmarks',
        code: '7.1',
        shortTitle: 'Incerteza e p-hacking',
        title: 'Intervalos de confiança, p-value e p-hacking no Eval Harness',
        theme: 'Estatística no Eval',
        level: 'profundidade',
        masteryCriterion: 'Dimensionar suítes de eval e detectar falsos vencedores antes de promover mudanças para produção.',
        noteUrl: '/notas/estatistica-critica-e-benchmarks/',
        resources: [
          {
            type: 'video',
            title: 'p-values: What they are and how to interpret them',
            url: 'https://www.youtube.com/watch?v=vemZtEM63GY',
            source: 'StatQuest',
          },
          {
            type: 'video',
            title: 'Statistical Power, Clearly Explained',
            url: 'https://www.youtube.com/watch?v=Rsc5znwR5FA',
            source: 'StatQuest',
          },
          {
            type: 'video',
            title: 'Bayes theorem, the geometry of changing beliefs',
            url: 'https://www.youtube.com/watch?v=HZGCoVF3YvM',
            source: '3Blue1Brown',
          },
        ],
        requires: ['cp-ci-observability'],
        grid: { col: 4, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-multiple-testing',
            title: 'Simular 20 variações de prompt (p-hacking) e ver o falso vencedor despencar no holdout',
            artifact: 'Lab 03: simulador mostrando queda de 70.1% para 50.1%',
          },
          {
            id: 'sub-power-sample',
            title: 'Intervalo de confiança de Wilson/bootstrap e tamanho mínimo de amostra para comparar versões',
            artifact: 'Lab 03: N=30 (+/-16.8 pp) vs N=384 (+/-5.0 pp)',
          },
          {
            id: 'sub-selection-simpson',
            title: 'Paradoxo de Simpson e segmentação obrigatória por categoria de tarefa no relatório do eval',
            artifact: 'Lab: quebrar score agregado por dificuldade e idioma',
          },
        ],
      },
      {
        id: 'cp-validation-metrics',
        code: '7.2',
        shortTitle: 'Holdout e PR-AUC',
        title: 'Holdout cego, vazamento e PR-AUC em guardrails raros',
        theme: 'Validação sem Viés',
        level: 'profundidade',
        masteryCriterion: 'Calibrar detectores de falhas/PII raras usando PR-AUC e matriz de custo assimétrico.',
        resources: [
          {
            type: 'doc',
            title: 'Classification: Accuracy, Precision, Recall',
            url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
            source: 'Google ML Crash Course',
          },
          {
            type: 'video',
            title: 'ROC and AUC Explained',
            url: 'https://www.youtube.com/watch?v=4jRBRDbJemM',
            source: 'StatQuest',
          },
        ],
        requires: ['cp-stats-benchmarks'],
        grid: { col: 4, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-leakage-splits',
            title: 'Splits temporais e por repositório/usuário para impedir vazamento entre dev e holdout',
            artifact: 'Lab: separar golden holdout cego em pipeline de CI',
          },
          {
            id: 'sub-prauc-imbalance',
            title: 'Precision, Recall e PR-AUC vs ROC-AUC quando falhas críticas ocorrem em menos de 1%',
            artifact: 'Lab: mostrar por que 99% de acurácia mascara filtro cego',
          },
          {
            id: 'sub-calibration-cost',
            title: 'Calibração de threshold por custo financeiro e operacional de falso alarme vs omissão',
            artifact: 'Lab: curva de custo de bloqueio vs vazamento',
          },
        ],
      },
    ],
  },
  {
    id: 'seguranca-ia',
    code: 'A8',
    phase: 'fim',
    title: 'Segurança Ofensiva, Anti-PII e Zero-Trust',
    subtitle: 'Blindar dados, ferramentas MCP e autonomia de agentes contra ataques reais em produção.',
    icon: 'shield-check',
    checkpoints: [
      {
        id: 'cp-llm-threat-model',
        code: '8.1',
        shortTitle: 'Red Team e Injection',
        title: 'Modelagem de ameaças, prompt injection e confused deputy',
        theme: 'Ameaças em Agentes',
        level: 'maestria',
        masteryCriterion: 'Demonstrar vetores de injection indireto e exfiltração via MCP e bloquear na arquitetura.',
        resources: [
          {
            type: 'doc',
            title: 'OWASP Top 10 for LLM Applications',
            url: 'https://genai.owasp.org/llm-top-10/',
            source: 'OWASP GenAI',
          },
          {
            type: 'artigo',
            title: 'Prompt Injection Series',
            url: 'https://simonwillison.net/tags/prompt-injection/',
            source: 'Simon Willison',
          },
        ],
        requires: ['cp-validation-metrics'],
        grid: { col: 5, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-prompt-injection',
            title: 'Prompt injection direto e indireto escondido em documentos RAG, PRs e retorno de tools',
            artifact: 'Lab: suíte de payloads tentando sequestrar tool calls',
          },
          {
            id: 'sub-confused-deputy',
            title: 'Exfiltração e confused deputy em servidores MCP compartilhados sem identidade por usuário',
            artifact: 'Lab: propagação de escopo mínimo por token de sessão',
          },
          {
            id: 'sub-probabilistic-limits',
            title: 'Por que system prompt defensivo falha contra ataques adaptativos sem barreira estrutural',
            artifact: 'Lab: comparar bloqueio por prompt vs allowlist em código',
          },
        ],
      },
      {
        id: 'cp-zero-trust-pii',
        code: '8.2',
        shortTitle: 'Anti-PII e Auditoria',
        title: 'Contenção determinística de PII, menor privilégio e auditoria',
        theme: 'Zero-Trust & PII',
        level: 'maestria',
        masteryCriterion: 'Operar gateway anti-PII, sandboxing estrito de tools e trilha imutável auditável por compliance.',
        resources: [
          {
            type: 'doc',
            title: 'OWASP GenAI Security Project',
            url: 'https://genai.owasp.org/',
            source: 'OWASP',
          },
        ],
        requires: ['cp-llm-threat-model'],
        grid: { col: 5, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-pii-redaction',
            title: 'Detecção e mascaramento determinístico de CPF, tokens e PII antes da chamada ao modelo',
            artifact: 'Lab: proxy anti-PII medindo latência e taxa de detecção',
          },
          {
            id: 'sub-least-privilege-sandbox',
            title: 'Menor privilégio, allowlists de parâmetros e contenção de blast radius em execução de código',
            artifact: 'Lab: policy engine bloqueando caminhos e comandos fora do escopo',
          },
          {
            id: 'sub-redteam-audit',
            title: 'Suíte automatizada de red teaming e trilha imutável de auditoria para cada ação do agente',
            artifact: 'Lab: relatório automático de conformidade em CI',
          },
        ],
      },
    ],
  },
  {
    id: 'sintese-evidencia',
    code: 'A9',
    phase: 'fim',
    title: 'Dissecação de Papers e Arquiteturas Públicas',
    subtitle: 'Validar novidades científicas em código pequeno e documentar sistemas reais com métricas abertas.',
    icon: 'sliders-horizontal',
    checkpoints: [
      {
        id: 'cp-paper-dissection',
        code: '9.1',
        shortTitle: 'Papers na Prática',
        title: 'Dissecar papers novos e testar a tese em código enxuto',
        theme: 'Leitura Experimental',
        level: 'maestria',
        masteryCriterion: 'Testar afirmações de papers contra baselines reais separando ganho de arquitetura de hype.',
        resources: [
          {
            type: 'paper',
            title: 'Attention Is All You Need',
            url: 'https://arxiv.org/abs/1706.03762',
            source: 'arXiv (Vaswani et al.)',
          },
          {
            type: 'paper',
            title: 'Training Compute-Optimal Large Language Models (Chinchilla)',
            url: 'https://arxiv.org/abs/2203.15556',
            source: 'arXiv (Hoffmann et al.)',
          },
          {
            type: 'paper',
            title: 'Direct Preference Optimization (DPO)',
            url: 'https://arxiv.org/abs/2305.18290',
            source: 'arXiv (Rafailov et al.)',
          },
          {
            type: 'paper',
            title: 'DeepSeek-R1: Incentivizing Reasoning via RL',
            url: 'https://arxiv.org/abs/2501.12948',
            source: 'arXiv (DeepSeek)',
          },
        ],
        requires: ['cp-zero-trust-pii'],
        grid: { col: 5, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-four-pass',
            title: 'Leitura cirúrgica (Abstract -> Limitations -> Ablations -> Setup) antes de testar em lab',
            artifact: 'Lab: reproduzir 1 técnica de paper contra baseline simples',
          },
          {
            id: 'sub-hype-redflags',
            title: 'Identificar data contamination, baselines fracos e custo oculto de test-time compute',
            artifact: 'Lab: desmonte escrito com números próprios',
          },
        ],
      },
      {
        id: 'cp-synthesis-writing',
        code: '9.2',
        shortTitle: 'ADRs e Cases Públicos',
        title: 'Arquiteturas de referência, ADRs e casos reproduzíveis (PT/EN)',
        theme: 'Arquitetura Aberta',
        level: 'maestria',
        masteryCriterion: 'Publicar arquiteturas completas com código, traces, custo, p95 e postmortems reproduzíveis.',
        resources: [
          {
            type: 'dados',
            title: 'Epoch AI - Key Trends & Compute Data',
            url: 'https://epoch.ai/data/trends',
            source: 'Epoch AI',
          },
          {
            type: 'dados',
            title: 'Artificial Analysis - Benchmarks & Economics',
            url: 'https://artificialanalysis.ai/',
            source: 'Artificial Analysis',
          },
        ],
        requires: ['cp-paper-dissection'],
        grid: { col: 5, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-staff-system-design',
            title: 'Documentar ADRs de plataforma de IA (custo, latência p95, falhas, limites e rollback)',
            artifact: 'Lab: 3 arquiteturas completas reproduzíveis no GitHub',
          },
          {
            id: 'sub-counterexample-bank',
            title: 'Manter suíte pessoal de testes para validar novos modelos e frameworks em minutos',
            artifact: 'Lab: harness pessoal versionado com histórico de rodadas',
          },
          {
            id: 'sub-primary-radar',
            title: 'Radar técnico baseado em Epoch AI, Artificial Analysis, Anthropic Engineering e Hamel Husain',
            artifact: 'Lab: revisões trimestrais guiadas por dados medidos',
          },
        ],
      },
    ],
  },
];
