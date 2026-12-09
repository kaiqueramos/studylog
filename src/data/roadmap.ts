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
    title: 'Nivelamento',
    short: '1. Nivelamento',
    description:
      'Estatística experimental, métricas de decisão e sistemas distribuídos para nunca ser refutado no básico.',
  },
  meio: {
    code: 'Fase 2',
    title: 'Núcleo e Plataforma',
    short: '2. Núcleo e Plataforma',
    description:
      'Mecânica aplicada de modelos, RAG auditável, MCP/agentes e economia de inferência em produção.',
  },
  fim: {
    code: 'Fase 3',
    title: 'Rigor e Autoridade',
    short: '3. Rigor e Autoridade',
    description:
      'Evals empíricos, segurança aplicada, dissecação de papers e defesa técnica sustentada por dados.',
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
    id: 'stats-rigor',
    code: 'A1',
    phase: 'inicio',
    title: 'Estatística Crítica e Rigor Experimental',
    subtitle: 'Nivelamento quantitativo para ler benchmarks, validar experimentos e não errar interpretação de dados.',
    icon: 'function',
    checkpoints: [
      {
        id: 'cp-stats-benchmarks',
        code: '1.1',
        shortTitle: 'Estatística e Benchmarks',
        title: 'Probabilidade aplicada, intervalos e leitura de benchmarks',
        theme: 'Estatística Crítica',
        level: 'base',
        masteryCriterion: 'Explicar p-valor sem mitos, calcular intervalos de confiança e desmontar testes enviesados.',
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
        requires: [],
        grid: { col: 1, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-pvalue-ci',
            title: 'O que p-valor realmente mede vs intervalo de confiança e probabilidade da hipótese',
            artifact: 'Evitar o erro clássico de p=0.03 = 97% de certeza',
          },
          {
            id: 'sub-power-sample',
            title: 'Poder estatístico, tamanho de efeito e cálculo de tamanho de amostra para evals',
            artifact: 'Quantos casos preciso para comparar dois prompts',
          },
          {
            id: 'sub-multiple-testing',
            title: 'Múltiplas comparações (p-hacking) e regressão à média ao testar dezenas de prompts',
            artifact: 'Por que o vencedor do benchmark pequeno regride depois',
          },
          {
            id: 'sub-selection-simpson',
            title: 'Viés de seleção, viés de sobrevivência e paradoxo de Simpson em métricas agregadas',
            artifact: 'Sempre segmentar falhas por categoria de tarefa',
          },
        ],
      },
      {
        id: 'cp-validation-metrics',
        code: '1.2',
        shortTitle: 'Validação e PR-AUC',
        title: 'Validação sem vazamento e métricas sob custo assimétrico',
        theme: 'Métricas & Decisão',
        level: 'base',
        masteryCriterion: 'Construir conjuntos de teste sem data leakage e escolher métricas alinhadas ao custo de erro.',
        resources: [
          {
            type: 'doc',
            title: 'Classification: Accuracy, Precision, Recall',
            url: 'https://developers.google.com/machine-learning/crash-course/classification',
            source: 'Google ML Crash Course',
          },
          {
            type: 'doc',
            title: 'ROC and AUC Explained',
            url: 'https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc',
            source: 'Google ML Crash Course',
          },
        ],
        requires: ['cp-stats-benchmarks'],
        grid: { col: 1, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-leakage-splits',
            title: 'Splits temporais e por grupo contra vazamento de dados entre desenvolvimento e validação',
            artifact: 'Holdout cego para validar mudanças antes de produção',
          },
          {
            id: 'sub-prauc-imbalance',
            title: 'Precision, Recall, F1, ROC-AUC vs PR-AUC em eventos raros (guardrails, PII, falhas)',
            artifact: 'Por que acurácia alta engana quando erro ocorre em 0.5%',
          },
          {
            id: 'sub-calibration-cost',
            title: 'Calibração de confiança e escolha de threshold por custo assimétrico de falso alarme vs omissão',
            artifact: 'Trade-off quantitativo para bloqueios e alertas',
          },
          {
            id: 'sub-deterministic-baseline',
            title: 'Regra do baseline determinístico (heurística, regex, BM25) antes de chamar um LLM',
            artifact: 'Provar ganho líquido acima da solução mais simples',
          },
        ],
      },
    ],
  },
  {
    id: 'sistemas-base',
    code: 'A2',
    phase: 'inicio',
    title: 'Sistemas Distribuídos e Plataforma na Base',
    subtitle: 'Engenharia de sistemas resilientes onde chamadas de IA são componentes lentos, caros e não-determinísticos.',
    icon: 'hard-drives',
    checkpoints: [
      {
        id: 'cp-dist-resilience',
        code: '2.1',
        shortTitle: 'Resiliência Distribuída',
        title: 'Confiabilidade distribuída aplicada a APIs de IA',
        theme: 'Sistemas Distribuídos',
        level: 'base',
        masteryCriterion: 'Projetar fluxos com idempotência, retries seguros, backpressure e execução durável.',
        resources: [
          {
            type: 'artigo',
            title: 'Making retries safe with idempotent APIs',
            url: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/',
            source: 'Amazon Builders Library',
          },
          {
            type: 'artigo',
            title: 'Timeouts, retries, and backoff with jitter',
            url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
            source: 'Amazon Builders Library',
          },
        ],
        requires: ['cp-validation-metrics'],
        grid: { col: 1, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-idempotency-retries',
            title: 'Idempotência, retries com backoff exponencial + jitter, timeouts e circuit breakers',
            artifact: 'Evitar duplicação de ações e tempestade de tokens',
          },
          {
            id: 'sub-durable-workflows',
            title: 'Filas com backpressure, estado persistente e workflows duráveis para tarefas longas',
            artifact: 'Recuperar falhas parciais sem recomeçar do zero',
          },
          {
            id: 'sub-telemetry-lineage',
            title: 'Armazenamento analítico (Parquet), correlação de traces e linhagem de cada decisão',
            artifact: 'Base de dados limpa para auditoria e evals',
          },
        ],
      },
      {
        id: 'cp-platform-k8s',
        code: '2.2',
        shortTitle: 'Plataforma e Containers',
        title: 'Fundamentos de plataforma, containers e contratos',
        theme: 'Plataforma & Infra',
        level: 'profundidade',
        masteryCriterion: 'Operar serviços de plataforma de IA em Kubernetes com isolamento, limites e versionamento rigoroso.',
        resources: [
          {
            type: 'doc',
            title: 'Kubernetes Concepts Overview',
            url: 'https://kubernetes.io/docs/concepts/',
            source: 'Kubernetes Docs',
          },
        ],
        requires: ['cp-dist-resilience'],
        grid: { col: 1, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-k8s-workloads',
            title: 'Workloads em Kubernetes: limites de recursos, isolamento de rede, secrets e saúde (base CKA)',
            artifact: 'Rodar gateways, MCP servers e runners com segurança',
          },
          {
            id: 'sub-io-concurrency',
            title: 'Concorrência I/O-bound, connection pooling, streaming SSE e controle de rate limits',
            artifact: 'Saturar throughput sem estourar RPM/TPM do provedor',
          },
          {
            id: 'sub-config-versioning',
            title: 'Versionamento acoplado de prompts, schemas de ferramentas, modelos e datasets de teste',
            artifact: 'Rollback instantâneo quando uma versão degrada',
          },
        ],
      },
    ],
  },
  {
    id: 'mecanica-llms',
    code: 'A3',
    phase: 'meio',
    title: 'Mecânica dos Modelos Existentes (Prós e Contras)',
    subtitle: 'Entender o comportamento interno dos modelos atuais sem precisar treiná-los, sabendo onde acertam e quebram.',
    icon: 'cpu',
    checkpoints: [
      {
        id: 'cp-llm-behavior',
        code: '3.1',
        shortTitle: 'Tokenização e Contexto',
        title: 'Tokenização, atenção e limites estruturais de contexto',
        theme: 'Limites de LLMs',
        level: 'base',
        masteryCriterion: 'Explicar com precisão mecânica por que modelos erram contagem, contexto longo e raciocínio em passo único.',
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
        requires: ['cp-platform-k8s'],
        grid: { col: 2, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-bpe-practical',
            title: 'Tokenização BPE na prática: impacto em custo em português, código, JSON e falhas em caracteres',
            artifact: 'Por que modelo erra aritmética e letras sem tool',
          },
          {
            id: 'sub-autoregressive-limits',
            title: 'Geração autoregressiva token a token: ausência de planejamento reverso em um único passo',
            artifact: 'Por que "pensar antes" em tokens melhora acerto',
          },
          {
            id: 'sub-context-degradation',
            title: 'Lost in the middle e degradação de precisão com aumento de distratores no prompt',
            artifact: 'Janela anunciada (1M) vs janela efetiva',
          },
          {
            id: 'sub-sampling-variance',
            title: 'Temperatura, top-p, min-p e por que temperature=0 ainda não garante determinismo absoluto',
            artifact: 'Variância de batching e ponto flutuante em GPU',
          },
        ],
      },
      {
        id: 'cp-model-selection',
        code: '3.2',
        shortTitle: 'Seleção de Modelos',
        title: 'Taxonomia prática de modelos e escolha por tarefa',
        theme: 'Seleção de Modelos',
        level: 'profundidade',
        masteryCriterion: 'Escolher entre frontier, aberto, pequeno, raciocínio ou multimodal justificando qualidade, latência e preço.',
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
        ],
        requires: ['cp-llm-behavior'],
        grid: { col: 3, row: 1 },
        subcheckpoints: [
          {
            id: 'sub-base-instruct-reasoning',
            title: 'Diferença prática entre modelo base, instruído (SFT/DPO) e raciocínio (test-time compute)',
            artifact: 'Quando pagar 10x em tokens de raciocínio realmente compensa',
          },
          {
            id: 'sub-frontier-vs-open',
            title: 'Proprietários frontier vs abertos (MoE vs denso) vs modelos pequenos especializados',
            artifact: 'Trade-off privacidade, latência, lock-in e manutenção',
          },
          {
            id: 'sub-multimodal-tradeoffs',
            title: 'Prós e contras de VLMs, áudio/voz em tempo real e OCR dedicado vs VLM fim-a-fim',
            artifact: 'Custo de tokens visuais e alucinação em tabelas',
          },
          {
            id: 'sub-when-not-llm',
            title: 'Quando NÃO usar IA generativa: regras determinísticas, SQL, busca exata e ML tabular',
            artifact: 'Economia imediata evitando complexidade desnecessária',
          },
        ],
      },
    ],
  },
  {
    id: 'contexto-rag',
    code: 'A4',
    phase: 'meio',
    title: 'Engenharia de Contexto e RAG Auditável',
    subtitle: 'Fazer o modelo trabalhar sobre dados reais e mutáveis com alta revocação, precisão e citações rastreáveis.',
    icon: 'chart-bar',
    checkpoints: [
      {
        id: 'cp-hybrid-retrieval',
        code: '4.1',
        shortTitle: 'Busca Híbrida e RAG',
        title: 'Busca híbrida, chunking e avaliação da recuperação',
        theme: 'RAG & Busca',
        level: 'base',
        masteryCriterion: 'Isolar e medir a qualidade da recuperação antes da geração, combinando léxico, vetorial e reranking.',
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
        grid: { col: 2, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-bm25-dense-rrf',
            title: 'BM25 (léxico) + embeddings densos + fusão RRF para cobrir códigos exatos e semântica',
            artifact: 'Resolver falha clássica de busca só por embedding',
          },
          {
            id: 'sub-chunking-contextual',
            title: 'Chunking estrutural por documento, metadados ricos, contextual retrieval e reranking',
            artifact: 'Preservar hierarquia de seções e contexto perdido',
          },
          {
            id: 'sub-retrieval-metrics',
            title: 'Medir recall@k, MRR e NDCG de forma independente do LLM gerador',
            artifact: 'Separar falha de busca de falha de síntese',
          },
        ],
      },
      {
        id: 'cp-context-architecture',
        code: '4.2',
        shortTitle: 'Prompt vs RAG vs FT',
        title: 'Decisão arquitetural: Prompt vs Contexto vs RAG vs Fine-Tuning',
        theme: 'Arquitetura de Contexto',
        level: 'profundidade',
        masteryCriterion: 'Defender em System Design por que cada padrão resolve um problema distinto (e quando fine-tuning piora).',
        resources: [
          {
            type: 'doc',
            title: 'Prompt Engineering Overview',
            url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview',
            source: 'Anthropic Docs',
          },
          {
            type: 'paper',
            title: 'LoRA: Low-Rank Adaptation of Large Language Models',
            url: 'https://arxiv.org/abs/2106.09685',
            source: 'arXiv (Hu et al.)',
          },
        ],
        requires: ['cp-hybrid-retrieval'],
        grid: { col: 3, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-decision-framework',
            title: 'Matriz de decisão por frescor de dado, volume, formato estrito, latência e orçamento',
            artifact: 'Documentar escolha como ADR replicável',
          },
          {
            id: 'sub-grounding-citations',
            title: 'Grounding estrito, citação por trecho recuperado e tratamento explícito de "não encontrado"',
            artifact: 'Reduzir alucinação em respostas factuais',
          },
          {
            id: 'sub-managed-ft-limits',
            title: 'Quando ajuste fino gerenciado (estilo/formato/classificação) vale vs custo de manutenção contínua',
            artifact: 'Evitar fine-tuning para injetar conhecimento mutável',
          },
        ],
      },
    ],
  },
  {
    id: 'agentes-mcp',
    code: 'A5',
    phase: 'meio',
    title: 'Agentes, MCP, Agent Skills e Orquestração',
    subtitle: 'Transformar chamadas probabilísticas em sistemas confiáveis de software e Agentic SDLC.',
    icon: 'sliders-horizontal',
    checkpoints: [
      {
        id: 'cp-mcp-contracts',
        code: '5.1',
        shortTitle: 'MCP, Skills e Contratos',
        title: 'Contratos tipados, MCP Servers e Agent Skills',
        theme: 'MCP & Ferramentas',
        level: 'profundidade',
        masteryCriterion: 'Desenhar interfaces de ferramentas à prova de mau uso do modelo e publicar MCP servers seguros.',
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
        requires: ['cp-context-architecture'],
        grid: { col: 2, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-structured-outputs',
            title: 'Tool calling, structured outputs com JSON Schema estrito e validação de entrada/saída',
            artifact: 'Erros acionáveis de validação devolvidos ao modelo',
          },
          {
            id: 'sub-mcp-architecture',
            title: 'Arquitetura de servidores MCP (tools, resources, prompts), transporte, auth e escopo mínimo',
            artifact: 'Publicar MCP Server limpo e testável em TypeScript',
          },
          {
            id: 'sub-agent-skills',
            title: 'Design de Agent Skills modulares: carregamento sob demanda e redução de poluição de contexto',
            artifact: 'Separar conhecimento procedural do prompt global',
          },
        ],
      },
      {
        id: 'cp-agent-topologies',
        code: '5.2',
        shortTitle: 'Topologias e Erro p^n',
        title: 'Topologias, erro composto e confiabilidade em cadeia',
        theme: 'Orquestração',
        level: 'profundidade',
        masteryCriterion: 'Medir quando multi-agente ajuda vs quando apenas multiplica latência, tokens e taxa de falha.',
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
        requires: ['cp-mcp-contracts'],
        grid: { col: 3, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-compound-error-math',
            title: 'Matemática do erro composto p^n e checkpoints determinísticos entre passos críticos',
            artifact: 'Limitar autonomia onde verificação é barata',
          },
          {
            id: 'sub-workflow-patterns',
            title: 'Padrões compostos (prompt chaining, routing, parallel, evaluator-optimizer) vs loop aberto',
            artifact: 'Referência: Building Effective Agents',
          },
          {
            id: 'sub-multiagent-overhead',
            title: 'Custo real de topologias multi-agente (tokens 4x+, coordenação, contexto duplicado)',
            artifact: 'Benchmark empírico de single-agent vs multi-agent',
          },
          {
            id: 'sub-hitl-rollback',
            title: 'Human-in-the-loop, dry-run obrigatório e rollback em ferramentas com efeito colateral',
            artifact: 'Segurança operacional em SDLC automatizado',
          },
        ],
      },
    ],
  },
  {
    id: 'finops-inferencia',
    code: 'A6',
    phase: 'meio',
    title: 'Economia de Inferência, Latência e FinOps',
    subtitle: 'Operar IA com mentalidade de plataforma: otimizar TTFT, TPOT, cache e custo por tarefa resolvida.',
    icon: 'stack',
    checkpoints: [
      {
        id: 'cp-latency-caching',
        code: '6.1',
        shortTitle: 'Latência e KV Cache',
        title: 'Mecânica de latência e caching sem tocar em pesos',
        theme: 'Latência & Cache',
        level: 'profundidade',
        masteryCriterion: 'Diagnosticar gargalos de TTFT vs TPOT e cortar custos com prefix caching e estrutura de prompt.',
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
        requires: ['cp-agent-topologies'],
        grid: { col: 2, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-ttft-tpot-mechanics',
            title: 'Prefill (compute-bound -> TTFT) vs Decode (memory-bound -> TPOT) no orçamento de UX',
            artifact: 'Explicar por que input gigante atrasa o primeiro token',
          },
          {
            id: 'sub-kv-prefix-caching',
            title: 'Como KV Cache e prompt/prefix caching funcionam e como ordenar blocos estáticos no início',
            artifact: 'Corte de 50% a 90% em custo de tokens repetidos',
          },
          {
            id: 'sub-quantization-awareness',
            title: 'Impacto prático de quantização (FP8, INT8, AWQ) em qualidade, throughput e preço de serving',
            artifact: 'Saber testar regressão antes de trocar precisão',
          },
        ],
      },
      {
        id: 'cp-finops-cloud',
        code: '6.2',
        shortTitle: 'FinOps e Model Routing',
        title: 'FinOps de tokens, model routing e plataforma cloud',
        theme: 'FinOps & Cloud',
        level: 'profundidade',
        masteryCriterion: 'Reduzir custo por tarefa concluída combinando roteamento, batching e governança cloud (alinhado à AIP-C01).',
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
        grid: { col: 3, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-model-routing',
            title: 'Roteamento dinâmico: modelo rápido/barato para triagem e escalonamento seletivo para frontier',
            artifact: 'Custo por tarefa resolvida, não por token avulso',
          },
          {
            id: 'sub-batch-streaming',
            title: 'Batch APIs assíncronas (50% menos custo), streaming e limites de saída (max_tokens)',
            artifact: 'Separar cargas interativas de processamento em lote',
          },
          {
            id: 'sub-bedrock-governance',
            title: 'Plataforma gerenciada (Bedrock / gateways): quotas por tenant, fallback multi-região e guardrails',
            artifact: 'Base prática da AWS GenAI Developer Pro (AIP-C01)',
          },
        ],
      },
    ],
  },
  {
    id: 'evals-obs',
    code: 'A7',
    phase: 'fim',
    title: 'Evals Empíricos, Observabilidade e Benchmarks',
    subtitle: 'O diferencial que torna qualquer argumento seu irrefutável: evidência medida, reprodutível e versionada.',
    icon: 'flask',
    checkpoints: [
      {
        id: 'cp-evals-design',
        code: '7.1',
        shortTitle: 'Evals Calibrados',
        title: 'Análise de falhas e suítes de avaliação calibradas',
        theme: 'Evals',
        level: 'profundidade',
        masteryCriterion: 'Construir evals a partir de falhas reais e calibrar juízes automáticos contra revisão humana.',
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
            title: 'Análise manual de erros (open e axial coding) em traces reais antes de inventar score',
            artifact: 'Taxonomia concreta das falhas do sistema',
          },
          {
            id: 'sub-det-vs-judge',
            title: 'Asserções determinísticas (schema, compilação, testes) vs LLM-as-a-judge',
            artifact: 'Usar código sempre que a regra for verificável',
          },
          {
            id: 'sub-judge-calibration',
            title: 'Vieses de LLM-as-a-judge (tamanho, posição, família) e alinhamento com amostra humana',
            artifact: 'Medir concordância (Cohen kappa / Spearman) do juiz',
          },
          {
            id: 'sub-passk-consistency',
            title: 'Pass@1 vs Pass@k, variância entre rodadas e confiança estatística antes de declarar vitória',
            artifact: 'Separar ganho real de sorte estocástica',
          },
        ],
      },
      {
        id: 'cp-ci-observability',
        code: '7.2',
        shortTitle: 'Observabilidade e CI Gates',
        title: 'Observabilidade, CI regression gates e A/B em produção',
        theme: 'Observabilidade & CI',
        level: 'maestria',
        masteryCriterion: 'Operar pipeline onde toda mudança de prompt, modelo ou MCP passa por regressão automática e telemetria.',
        resources: [
          {
            type: 'artigo',
            title: 'Evaluation-Driven Development & CI Gates',
            url: 'https://hamel.dev/blog/posts/evals/',
            source: 'Hamel Husain',
          },
        ],
        requires: ['cp-evals-design'],
        grid: { col: 4, row: 3 },
        subcheckpoints: [
          {
            id: 'sub-distributed-tracing',
            title: 'Tracing completo (latência por etapa, tokens, tool calls, erros) e replay determinístico',
            artifact: 'Reproduzir exatamente a falha reportada pelo usuário',
          },
          {
            id: 'sub-ci-eval-gate',
            title: 'Eval harness em CI bloqueando regressões de qualidade, latência p95 e custo por tarefa',
            artifact: 'Case público de portfólio Staff AI Platform',
          },
          {
            id: 'sub-online-ab-impact',
            title: 'Testes A/B online conectando score offline a taxa de adoção, retrabalho e valor real',
            artifact: 'Provar ROI técnico sem chute',
          },
        ],
      },
    ],
  },
  {
    id: 'seguranca-ia',
    code: 'A8',
    phase: 'fim',
    title: 'Segurança Aplicada, Anti-PII e Governança',
    subtitle: 'Proteger dados, ferramentas e identidades contra ataques reais em aplicações e agentes de IA.',
    icon: 'shield-check',
    checkpoints: [
      {
        id: 'cp-llm-threat-model',
        code: '8.1',
        shortTitle: 'Ameaças em Agentes',
        title: 'Modelagem de ameaças em sistemas agênticos',
        theme: 'Ameaças',
        level: 'profundidade',
        masteryCriterion: 'Mapear vetores de prompt injection, exfiltração e abuso de ferramentas em qualquer arquitetura.',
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
        requires: ['cp-ci-observability'],
        grid: { col: 4, row: 2 },
        subcheckpoints: [
          {
            id: 'sub-prompt-injection',
            title: 'Prompt injection direto e indireto (em RAG, PRs, e-mails, web e retornos de tools)',
            artifact: 'Regra de ouro: dado externo nunca vira instrução confiável',
          },
          {
            id: 'sub-confused-deputy',
            title: 'Exfiltração via tool calling e confused deputy em servidores MCP compartilhados',
            artifact: 'Separar identidade e escopo do usuário da tool',
          },
          {
            id: 'sub-probabilistic-limits',
            title: 'Por que guardrails em texto e "system prompt defensivo" falham contra ataques adaptativos',
            artifact: 'Defesa estrutural vence pedido educado no prompt',
          },
        ],
      },
      {
        id: 'cp-zero-trust-pii',
        code: '8.2',
        shortTitle: 'Anti-PII e Zero-Trust',
        title: 'Anti-PII, isolamento e red teaming sistemático',
        theme: 'Zero-Trust & PII',
        level: 'maestria',
        masteryCriterion: 'Implementar contenção determinística de PII, menor privilégio e auditoria contínua de agentes.',
        resources: [
          {
            type: 'doc',
            title: 'OWASP GenAI Security Project',
            url: 'https://genai.owasp.org/',
            source: 'OWASP',
          },
        ],
        requires: ['cp-llm-threat-model'],
        grid: { col: 4, row: 4 },
        subcheckpoints: [
          {
            id: 'sub-pii-redaction',
            title: 'Detecção e mascaramento determinístico de PII e segredos antes de chamar provedores externos',
            artifact: 'Medir recall de detecção com PR-AUC e custo de falso positivo',
          },
          {
            id: 'sub-least-privilege-sandbox',
            title: 'Menor privilégio, sandboxing de execução, allowlists de parâmetros e aprovação humana',
            artifact: 'Conter blast radius se o modelo for enganado',
          },
          {
            id: 'sub-redteam-audit',
            title: 'Suíte automatizada de red teaming e logs imutáveis de auditoria para ações de agentes',
            artifact: 'Pronto para revisão de security e compliance',
          },
        ],
      },
    ],
  },
  {
    id: 'debate-evidencia',
    code: 'A9',
    phase: 'fim',
    title: 'Papers, Dados Primários e Autoridade Técnica',
    subtitle: 'Ler ciência sem se perder em equações, separar sinal de hype e vencer revisões de arquitetura em inglês e português.',
    icon: 'aperture',
    checkpoints: [
      {
        id: 'cp-paper-dissection',
        code: '9.1',
        shortTitle: 'Dissecação de Papers',
        title: 'Desmonte de papers e palestras em 15 minutos',
        theme: 'Leitura Crítica',
        level: 'profundidade',
        masteryCriterion: 'Identificar em minutos se uma novidade publicada tem ganho real ou se depende de truque metodológico.',
        noteUrl: '/notas/como-ler-um-paper-em-15-minutos/',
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
        grid: { col: 5, row: 1, spanRows: 2 },
        subcheckpoints: [
          {
            id: 'sub-four-pass',
            title: 'Ordem cirúrgica: Abstract -> Limitations -> Baselines/Ablations -> Setup de avaliação',
            artifact: 'Pular o marketing da introdução',
          },
          {
            id: 'sub-hype-redflags',
            title: 'Detectar data contamination, baselines subajustados, cherry-picking e ausência de variância',
            artifact: 'Checklist de objeção técnica em 4 perguntas',
          },
          {
            id: 'sub-applied-canon',
            title: 'Ler os clássicos orientados a sistemas: Attention, Chinchilla, RAG, ReAct, LoRA, DPO, DeepSeek-R1',
            artifact: 'Entender o argumento central e limite de cada um',
          },
        ],
      },
      {
        id: 'cp-irrefutable-authority',
        code: '9.2',
        shortTitle: 'Autoridade e Debate Staff',
        title: 'Fontes primárias, contra-exemplos e System Design Staff',
        theme: 'Autoridade & Debate',
        level: 'maestria',
        masteryCriterion: 'Sustentar decisões técnicas com dados primários, contra-exemplos reproduzíveis e clareza em entrevistas Staff.',
        noteUrl: '/notas/fontes-sem-ruido/',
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
        grid: { col: 5, row: 3, spanRows: 2 },
        subcheckpoints: [
          {
            id: 'sub-primary-radar',
            title: 'Acompanhar dados primários: Epoch AI, Artificial Analysis, Anthropic Engineering, Hamel Husain, Ethan Mollick',
            artifact: 'Trocar opinião de timeline por número verificável',
          },
          {
            id: 'sub-counterexample-bank',
            title: 'Manter suíte pessoal de contra-exemplos reproduzíveis para testar modelos e claims novos',
            artifact: 'Evidência própria em 5 minutos de teste',
          },
          {
            id: 'sub-staff-system-design',
            title: 'Defender arquiteturas de plataforma de IA (em inglês) declarando premissas, p95, custo e modos de falha',
            artifact: 'Alinhamento direto ao alvo Staff AI Platform',
          },
          {
            id: 'sub-public-notes',
            title: 'Publicar desmontes e benchmarks limpos no studylog como prova técnica aberta',
            artifact: 'Portfólio vivo verificável por qualquer recrutador ou par',
          },
        ],
      },
    ],
  },
];
